// Asset: city_police_station | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16D_world_landmark) | Rig: static_diorama | 24-34m Civic Precinct HQ
// Primary: Stepped plaza plinth + 2-story precinct podium + command setback + dispatch tower + rooftop helipad & comms array

export const meta = {
    id: 'city_police_station',
    name: 'Metropolitan Police Station',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 8.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'civic_headquarters', 'night_beacon'],
    sceneTags: ['police', 'station', 'precinct', 'city', 'landmark', 'civic', 'emergency', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'civic_limestone', options: ['civic_limestone', 'metro_slate', 'heritage_brick'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.12, step: 0.04 },
        tierSegments: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.08, step: 0.02 }
    },
    presets: {
        default_hero: {
            label: 'Civic Limestone HQ',
            values: { colorway: 'civic_limestone', accentColor: '', spireRatio: 1.0, tierSegments: 3, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'District Precinct',
            values: { colorway: 'heritage_brick', accentColor: '', spireRatio: 0.9, tierSegments: 2, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Central Metro Command',
            values: { colorway: 'civic_limestone', accentColor: '', spireRatio: 1.12, tierSegments: 4, hasFloodlights: true, nightMode: false, scale: 1.06 }
        },
        night_or_state: {
            label: 'Night Watch Precinct',
            values: { colorway: 'metro_slate', accentColor: '#00E5FF', spireRatio: 1.02, tierSegments: 3, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Metro Slate Tactical HQ',
            values: { colorway: 'metro_slate', accentColor: '#FF9E2C', spireRatio: 1.08, tierSegments: 4, hasFloodlights: false, nightMode: false, scale: 0.98 }
        }
    },
    relatedAssets: ['patrol_cruiser_car', 'city_asphalt_road', 'city_fire_station', 'street_traffic_signal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['civic_limestone', 'metro_slate', 'heritage_brick'], 'civic_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.88, 1.12, 1.0);
    const tierSegments = clampInt(options.tierSegments, 2, 4, 3);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.08, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, tierSegments, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16D_world_landmark',
        rigClass: 'static_diorama',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        civic_limestone: { stone: '#E4DFD5', dark: '#454D59', blue: '#1E4C9A', steel: '#B8C4D0', brass: '#D4A24C', glow: '#00C4FF', warmWin: '#FFBE64' },
        metro_slate: { stone: '#5A6474', dark: '#2A303A', blue: '#1B3F7D', steel: '#C2CDD8', brass: '#CFA052', glow: '#00E5FF', warmWin: '#FFD07A' },
        heritage_brick: { stone: '#9B5748', dark: '#3E434C', blue: '#1D4688', steel: '#B4BFC9', brass: '#D4A24C', glow: '#38B6FF', warmWin: '#FFB95C' }
    };
    const pal = PALETTES[colorway] || PALETTES.civic_limestone;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smooth = roleProfile.smoothness || 2.45;

    const L = strictLayout({
        S,
        tierSegments,
        plinthW: 16.4 * S,
        plinthD: 13.8 * S,
        plinthH: 1.15 * S,
        podiumW: 13.6 * S,
        podiumD: 10.2 * S,
        podiumH: 8.0 * S,
        setbackW: 10.8 * S,
        setbackD: 8.4 * S,
        setbackH: 2.6 * S,
        towerW: 7.4 * S,
        towerD: 6.4 * S,
        towerH: (9.0 + tierSegments * 0.95) * S * spireRatio,
        penthouseW: 5.8 * S,
        penthouseD: 5.2 * S,
        penthouseH: 1.5 * S,
        mastH: 3.6 * S * spireRatio,
        porticoW: 5.4 * S,
        porticoD: 2.1 * S,
        porticoH: 4.1 * S,
        rColumn: 0.24 * S,
        rBollard: 0.16 * S,
        rRadome: 0.95 * S,
        rMastBase: 0.18 * S,
        rBeacon: 0.24 * S
    });

    const matStone = makeMat('mat_ps_stone', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'stone' });
    const matDark = makeMat('mat_ps_dark', 'stone_mineral', { color: pal.dark, roughness: 0.88, metalness: 0.04, microTexture: true, microKind: 'stone' });
    const matAsphalt = makeMat('mat_ps_asphalt', 'stone_mineral', { color: '#2E333B', roughness: 0.90, metalness: 0.02 });
    const matBlue = makeMat('mat_ps_blue', 'secondary_trim', { color: pal.blue, roughness: 0.44, metalness: 0.06, microTexture: true, microKind: 'panel_lines' });
    const matSteel = makeMat('mat_ps_steel', 'metal_hardware', { color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_ps_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matGlass = makeMat('mat_ps_glass', 'glass_clear', {
        color: '#6EAED8', roughness: 0.12, metalness: 0.22,
        emissive: pal.warmWin, emissiveIntensity: nightMode ? 0.92 : 0.04,
        dayEmissive: pal.warmWin, dayEmissiveIntensity: 0.04,
        nightEmissive: pal.warmWin, nightEmissiveIntensity: 0.92
    });
    const matBeaconBlue = makeMat('mat_ps_beacon_blue', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matBeaconRed = makeMat('mat_ps_beacon_red', 'emissive_core', {
        color: '#FF3B4E', roughness: 0.12, metalness: 0.08,
        emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.30,
        nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.55
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.civic_limestone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ps_stone) matByName.mat_ps_stone.color.set(p.stone);
        if (matByName.mat_ps_dark) matByName.mat_ps_dark.color.set(p.dark);
        if (matByName.mat_ps_blue) matByName.mat_ps_blue.color.set(p.blue);
        if (matByName.mat_ps_steel) matByName.mat_ps_steel.color.set(p.steel);
        if (matByName.mat_ps_brass) matByName.mat_ps_brass.color.set(p.brass);
        if (matByName.mat_ps_glass) {
            setDayEmissive(matByName.mat_ps_glass, p.warmWin, 0.04);
            setNightEmissive(matByName.mat_ps_glass, p.warmWin, 0.92);
        }
        if (matByName.mat_ps_beacon_blue) {
            matByName.mat_ps_beacon_blue.color.set(g);
            setDayEmissive(matByName.mat_ps_beacon_blue, g, 0.35);
            setNightEmissive(matByName.mat_ps_beacon_blue, g, 1.65);
        }
    });

    // 1. Plinth, Base Apron & Front Plaza Steps
    const baseStep = makeMesh('station_base_step', makeRoundedBox(L.plinthW + 1.0 * S, 0.36 * S, L.plinthD + 1.0 * S, 0.08 * S, 2, smooth), matAsphalt);
    baseStep.position.set(0, 0.18 * S, 0);
    animGroup.add(baseStep);

    const plinth = markNamedPart(makeMesh('station_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.14 * S, 2, smooth), matDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    for (let si = 0; si < 3; si++) {
        const stepH = (L.plinthH * 0.28);
        const stepW = (5.8 + (2 - si) * 0.55) * S;
        const stepD = 0.58 * S;
        const step = makeMesh(`station_front_step_${si + 1}`, makeRoundedBox(stepW, stepH, stepD, 0.05 * S, 1, smooth), matStone);
        step.position.set(0, stepH * 0.5 + si * (L.plinthH * 0.27), L.plinthD * 0.5 + (2 - si) * 0.48 * S + 0.18 * S);
        animGroup.add(step);
    }

    // 2. Main Precinct Podium (2-Story Civic Hall)
    const podiumBaseY = L.plinthH - 0.04 * S;
    const podium = markNamedPart(makeMesh('station_podium_body', bakeConvexEdgeHighlight(makeRoundedBox(L.podiumW, L.podiumH, L.podiumD, 0.16 * S, 2, smooth)), matStone));
    podium.position.set(0, podiumBaseY + L.podiumH * 0.5, 0);
    animGroup.add(podium);

    const podiumBlueBelt = makeMesh('station_podium_blue_belt', makeRoundedBox(L.podiumW + 0.24 * S, 0.62 * S, L.podiumD + 0.24 * S, 0.08 * S, 1, smooth), matBlue);
    podiumBlueBelt.position.set(0, podiumBaseY + L.podiumH * 0.52, 0);
    animGroup.add(podiumBlueBelt);

    const podiumCornice = markNamedPart(makeMesh('station_podium_cornice', makeRoundedBox(L.podiumW + 0.54 * S, 0.52 * S, L.podiumD + 0.54 * S, 0.10 * S, 2, smooth), matDark));
    podiumCornice.position.set(0, podiumBaseY + L.podiumH - 0.12 * S, 0);
    animGroup.add(podiumCornice);

    const pilasterGeo = makeRoundedBox(0.72 * S, L.podiumH - 0.36 * S, 0.72 * S, 0.08 * S, 1, smooth);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`station_podium_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matDark);
            pil.position.set(sx * (L.podiumW * 0.5 - 0.18 * S), podiumBaseY + L.podiumH * 0.5 - 0.08 * S, sz * (L.podiumD * 0.5 - 0.18 * S));
            animGroup.add(pil);
        }
    }
    pilasterGeo.dispose();

    // 3. Recessed Grand Civic Entry Vestibule & Portico Canopy (+Z)
    const vestibule = markNamedPart(makeMesh('station_entry_vestibule', makeRecessedPanel(3.8 * S, 3.2 * S, 0.72 * S, 0.32 * S, 0.48 * S, 0.05 * S), matDark));
    vestibule.position.set(0, podiumBaseY + 1.62 * S, L.podiumD * 0.5 + 0.12 * S);
    animGroup.add(vestibule);

    const doorGlassGeo = makeRoundedBox(1.42 * S, 2.52 * S, 0.10 * S, 0.03 * S, 1, smooth);
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
        const doorGlass = makeMesh(`station_entry_glass_${tag}`, doorGlassGeo, matGlass, false);
        doorGlass.position.set(sx * 0.78 * S, podiumBaseY + 1.48 * S, L.podiumD * 0.5 + 0.22 * S);
        animGroup.add(doorGlass);
    }
    doorGlassGeo.dispose();

    const porticoRoof = markNamedPart(makeMesh('station_portico_canopy', makeRoundedBox(L.porticoW, 0.48 * S, L.porticoD, 0.08 * S, 2, smooth), matDark));
    porticoRoof.position.set(0, podiumBaseY + L.porticoH, L.podiumD * 0.5 + L.porticoD * 0.5 - 0.10 * S);
    animGroup.add(porticoRoof);

    const porticoFascia = markNamedPart(makeMesh('station_portico_fascia', makeRoundedBox(L.porticoW + 0.22 * S, 0.92 * S, 0.32 * S, 0.06 * S, 1, smooth), matBlue));
    porticoFascia.position.set(0, podiumBaseY + L.porticoH + 0.56 * S, L.podiumD * 0.5 + L.porticoD - 0.18 * S);
    animGroup.add(porticoFascia);

    const colGeo = makeLatheProfile([
        [0, 0], [L.rColumn * 1.45, 0], [L.rColumn * 1.45, 0.35 * S], [L.rColumn * 1.05, 0.55 * S],
        [L.rColumn * 0.94, L.porticoH - 0.55 * S], [L.rColumn * 1.38, L.porticoH - 0.25 * S],
        [L.rColumn * 1.38, L.porticoH], [0, L.porticoH]
    ], 12);
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
        const col = markNamedPart(makeMesh(`station_portico_col_${tag}`, colGeo, matSteel));
        col.position.set(sx * (L.porticoW * 0.40), podiumBaseY + 0.02 * S, L.podiumD * 0.5 + L.porticoD - 0.36 * S);
        animGroup.add(col);
    }
    colGeo.dispose();

    const matMarquee = makeCanvasDecal('mat_ps_marquee', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#122952';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('POLICE', w * 0.5, h * 0.44, w - 48);
        ctx2d.fillStyle = '#7CE2FF';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('METRO PRECINCT 01', w * 0.5, h * 0.78, w - 64);
    }, { width: 512, height: 160, dayEmissive: '#7CE2FF', dayEmissiveIntensity: 0.20, nightEmissive: '#7CE2FF', nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('station_marquee_sign', porticoFascia, matMarquee, [L.porticoW * 0.92, 0.78 * S], {
        face: '+z', surfaceOffset: 0.020 * S, parent: animGroup
    });

    const crestBase = markNamedPart(makeMesh('station_crest_medallion', makeLatheProfile([
        [0, -0.10 * S], [0.88 * S, -0.10 * S], [0.92 * S, 0.06 * S], [0.80 * S, 0.14 * S], [0, 0.14 * S]
    ], 16), matBrass));
    crestBase.rotation.x = Math.PI * 0.5;
    crestBase.position.set(0, podiumBaseY + L.podiumH * 0.76, L.podiumD * 0.5 + 0.08 * S);
    animGroup.add(crestBase);

    const matCrest = makeCanvasDecal('mat_ps_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#183C7A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6B95C';
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E6B95C';
        ctx2d.beginPath();
        for (let i = 0; i < 10; i++) {
            const ang = -Math.PI * 0.5 + (i * Math.PI) / 5;
            const rad = i % 2 === 0 ? w * 0.29 : w * 0.13;
            const px = w * 0.5 + Math.cos(ang) * rad;
            const py = h * 0.5 + Math.sin(ang) * rad;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: '#E6B95C', dayEmissiveIntensity: 0.12, nightEmissive: '#E6B95C', nightEmissiveIntensity: 0.65 });
    mountSurfaceDecal('station_crest_decal', crestBase, matCrest, [1.46 * S, 1.46 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.018 * S, parent: animGroup
    });

    // 4. Podium Windows (Front & Sides) + Rear Patrol Sally-Port Garage (-Z)
    const pWinFrameGeo = makeRoundedBox(1.65 * S, 2.15 * S, 0.24 * S, 0.04 * S, 1, smooth);
    const pWinGlassGeo = makeRoundedBox(1.36 * S, 1.82 * S, 0.10 * S, 0.02 * S, 1, smooth);
    for (const [wi, wx] of [[1, -4.45 * S], [2, 4.45 * S]]) {
        for (const [fi, wy] of [[1, podiumBaseY + 2.1 * S], [2, podiumBaseY + 5.75 * S]]) {
            const wf = makeMesh(`station_podium_win_f_${wi}_${fi}`, pWinFrameGeo, matDark);
            wf.position.set(wx, wy, L.podiumD * 0.5 + 0.06 * S);
            const wg = makeMesh(`station_podium_glass_f_${wi}_${fi}`, pWinGlassGeo, matGlass, false);
            wg.position.set(wx, wy, L.podiumD * 0.5 + 0.14 * S);
            animGroup.add(wf, wg);
        }
    }
    for (const [si, sx] of [['l', 1], ['r', -1]]) {
        for (const [zi, wz] of [[1, -2.2 * S], [2, 2.2 * S]]) {
            const wf = makeMesh(`station_podium_win_${si}_${zi}`, pWinFrameGeo, matDark);
            wf.rotation.y = sx * Math.PI * 0.5;
            wf.position.set(sx * (L.podiumW * 0.5 + 0.06 * S), podiumBaseY + 5.75 * S, wz);
            const wg = makeMesh(`station_podium_glass_${si}_${zi}`, pWinGlassGeo, matGlass, false);
            wg.rotation.y = sx * Math.PI * 0.5;
            wg.position.set(sx * (L.podiumW * 0.5 + 0.14 * S), podiumBaseY + 5.75 * S, wz);
            animGroup.add(wf, wg);
        }
    }
    pWinFrameGeo.dispose();
    pWinGlassGeo.dispose();

    const sallyBay = markNamedPart(makeMesh('station_sally_port_bay', makeRecessedPanel(4.6 * S, 3.4 * S, 0.68 * S, 0.34 * S, 0.44 * S, 0.05 * S, { face: '-z' }), matDark));
    sallyBay.position.set(0, podiumBaseY + 1.72 * S, -(L.podiumD * 0.5 + 0.10 * S));
    const sallyShutter = makeMesh('station_sally_port_shutter', makeRoundedBox(3.85 * S, 2.75 * S, 0.12 * S, 0.03 * S, 1, smooth), matSteel);
    sallyShutter.position.set(0, podiumBaseY + 1.56 * S, -(L.podiumD * 0.5 + 0.14 * S));
    const sallyAwning = makeMesh('station_sally_port_awning', makeRoundedBox(5.1 * S, 0.34 * S, 1.35 * S, 0.06 * S, 1, smooth), matBlue);
    sallyAwning.position.set(0, podiumBaseY + 3.62 * S, -(L.podiumD * 0.5 + 0.62 * S));
    animGroup.add(sallyBay, sallyShutter, sallyAwning);

    // 5. Command Setback Level
    const setbackBaseY = podiumBaseY + L.podiumH - 0.04 * S;
    const setback = markNamedPart(makeMesh('station_setback_body', bakeConvexEdgeHighlight(makeRoundedBox(L.setbackW, L.setbackH, L.setbackD, 0.14 * S, 2, smooth)), matStone));
    setback.position.set(0, setbackBaseY + L.setbackH * 0.5, 0);
    const setbackCornice = makeMesh('station_setback_cornice', makeRoundedBox(L.setbackW + 0.44 * S, 0.38 * S, L.setbackD + 0.44 * S, 0.08 * S, 1, smooth), matBlue);
    setbackCornice.position.set(0, setbackBaseY + L.setbackH - 0.08 * S, 0);
    animGroup.add(setback, setbackCornice);

    const sbWinGeo = makeRoundedBox(L.setbackW * 0.72, 1.15 * S, 0.16 * S, 0.04 * S, 1, smooth);
    for (const [tag, sz] of [['f', 1], ['b', -1]]) {
        const sbWin = makeMesh(`station_setback_band_${tag}`, sbWinGeo, matGlass, false);
        sbWin.position.set(0, setbackBaseY + L.setbackH * 0.48, sz * (L.setbackD * 0.5 + 0.03 * S));
        animGroup.add(sbWin);
    }
    sbWinGeo.dispose();

    // 6. Upper Dispatch & Communications Tower (Dynamic tierSegments)
    const towerBaseY = setbackBaseY + L.setbackH - 0.04 * S;
    const tower = markNamedPart(makeMesh('station_tower_core', bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.14 * S, 2, smooth, 0.90)), matStone));
    tower.position.set(0, towerBaseY + L.towerH * 0.5, 0);
    animGroup.add(tower);

    const ribGeo = makeRoundedBox(0.46 * S, L.towerH * 0.94, 0.46 * S, 0.06 * S, 1, smooth, 0.90);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const rib = makeMesh(`station_tower_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ribGeo, matDark);
            rib.position.set(sx * (L.towerW * 0.46), towerBaseY + L.towerH * 0.49, sz * (L.towerD * 0.46));
            animGroup.add(rib);
        }
    }
    ribGeo.dispose();

    const tierBandGeo = makeRoundedBox(1, 0.30 * S, 1, 0.05 * S, 1, smooth);
    const tierWinGeo = makeRoundedBox(1, 1.05 * S, 0.14 * S, 0.03 * S, 1, smooth);
    for (let ti = 0; ti < L.tierSegments; ti++) {
        const frac = (ti + 0.55) / (L.tierSegments + 0.25);
        const taperAtY = 1 - 0.10 * frac;
        const ty = towerBaseY + L.towerH * frac;
        const band = makeMesh(`station_tower_band_${ti + 1}`, tierBandGeo, matBlue);
        band.scale.set(L.towerW * taperAtY + 0.26 * S, 1, L.towerD * taperAtY + 0.26 * S);
        band.position.set(0, ty - 0.68 * S, 0);
        animGroup.add(band);

        for (const [tag, sz] of [['f', 1], ['b', -1]]) {
            const tw = makeMesh(`station_tower_win_${ti + 1}_${tag}`, tierWinGeo, matGlass, false);
            tw.scale.set(L.towerW * taperAtY * 0.66, 1, 1);
            tw.position.set(0, ty + 0.06 * S, sz * (L.towerD * taperAtY * 0.5 + 0.03 * S));
            animGroup.add(tw);
        }
    }
    tierBandGeo.dispose();
    tierWinGeo.dispose();

    const towerTopY = towerBaseY + L.towerH;
    const crownCollar = markNamedPart(makeMesh('station_tower_crown', makeRoundedBox(L.towerW * 0.96, 0.58 * S, L.towerD * 0.96, 0.08 * S, 2, smooth), matDark));
    crownCollar.position.set(0, towerTopY - 0.16 * S, 0);
    animGroup.add(crownCollar);

    // 7. Penthouse, Helipad Deck & Asymmetric Comms Array (Top-Down + Hero Asymmetry)
    const pentBaseY = towerTopY + 0.06 * S;
    const penthouse = markNamedPart(makeMesh('station_penthouse_body', makeRoundedBox(L.penthouseW, L.penthouseH, L.penthouseD, 0.10 * S, 2, smooth), matDark));
    penthouse.position.set(0, pentBaseY + L.penthouseH * 0.5, 0);
    animGroup.add(penthouse);

    const pentTopY = pentBaseY + L.penthouseH;
    const helipadDeck = markNamedPart(makeMesh('station_helipad_deck', makeRoundedBox(L.penthouseW - 0.45 * S, 0.24 * S, L.penthouseD - 0.45 * S, 0.06 * S, 1, smooth), matAsphalt));
    helipadDeck.position.set(0, pentTopY + 0.08 * S, 0);
    animGroup.add(helipadDeck);

    const matHelipad = makeCanvasDecal('mat_ps_helipad', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A303A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#FFD046';
        ctx2d.lineWidth = 26;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 260px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('H', w * 0.5, h * 0.52, w * 0.65);
    }, { width: 512, height: 512, clipCircle: true, dayEmissive: '#FFD046', dayEmissiveIntensity: 0.10, nightEmissive: '#FFD046', nightEmissiveIntensity: 0.55 });
    mountSurfaceDecal('station_helipad_decal', helipadDeck, matHelipad, [3.6 * S, 3.6 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.020 * S, parent: animGroup
    });

    // Asymmetric Rooftop Radome (-X, -Z corner of setback roof)
    const radomeX = -(L.penthouseW * 0.5 + 0.25 * S);
    const radomeZ = -(L.penthouseD * 0.34);
    const radomeBase = makeMesh('station_radome_base', makeRoundedBox(1.55 * S, 0.72 * S, 1.55 * S, 0.08 * S, 1, smooth), matSteel);
    radomeBase.position.set(radomeX, towerTopY + 0.32 * S, radomeZ);
    const radomeDome = markNamedPart(makeMesh('station_radome_dome', makeLatheProfile([
        [0, 0], [L.rRadome * 0.88, 0], [L.rRadome, 0.36 * S], [L.rRadome * 0.85, 0.78 * S],
        [L.rRadome * 0.45, 1.08 * S], [0, 1.18 * S]
    ], 14), matStone));
    radomeDome.position.set(radomeX, towerTopY + 0.62 * S, radomeZ);
    animGroup.add(radomeBase, radomeDome);

    // Asymmetric Police Radio Mast (+X, -Z corner of penthouse)
    const mastX = L.penthouseW * 0.34;
    const mastZ = -(L.penthouseD * 0.32);
    const mastGeo = makeLatheProfile([
        [0, 0], [L.rMastBase * 1.4, 0], [L.rMastBase, 0.45 * S],
        [L.rMastBase * 0.55, L.mastH * 0.68], [L.rMastBase * 0.30, L.mastH], [0, L.mastH]
    ], 10);
    const commsMast = markNamedPart(makeMesh('station_comms_mast', mastGeo, matSteel));
    commsMast.position.set(mastX, pentTopY - 0.04 * S, mastZ);
    animGroup.add(commsMast);
    mastGeo.dispose();

    makeStrutBetween('station_mast_strut_1', [mastX, pentTopY + L.mastH * 0.42, mastZ], [mastX - 0.95 * S, pentTopY + 0.04 * S, mastZ + 0.35 * S], 0.05 * S, matSteel, { embed: 0.04 * S, parent: animGroup });
    makeStrutBetween('station_mast_strut_2', [mastX, pentTopY + L.mastH * 0.42, mastZ], [mastX - 0.25 * S, pentTopY + 0.04 * S, mastZ + 0.95 * S], 0.05 * S, matSteel, { embed: 0.04 * S, parent: animGroup });

    const dishGeo = makeLatheProfile([
        [0, -0.05 * S], [0.18 * S, -0.05 * S], [0.42 * S, 0.14 * S], [0.38 * S, 0.18 * S], [0, 0.02 * S]
    ], 12);
    const dish1 = makeMesh('station_comms_dish_1', dishGeo, matStone);
    dish1.rotation.x = Math.PI * 0.5;
    dish1.position.set(mastX, pentTopY + L.mastH * 0.58, mastZ + 0.18 * S);
    const dish2 = makeMesh('station_comms_dish_2', dishGeo, matStone);
    dish2.rotation.z = -Math.PI * 0.5;
    dish2.position.set(mastX + 0.18 * S, pentTopY + L.mastH * 0.74, mastZ);
    animGroup.add(dish1, dish2);
    dishGeo.dispose();

    const aviationBeacon = makeMesh('station_aviation_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matBeaconRed, false);
    aviationBeacon.position.set(mastX, pentTopY + L.mastH + L.rBeacon * 0.75, mastZ);
    animGroup.add(aviationBeacon);

    // Rooftop HVAC Units on Rear Setback Roof (Back-3/4 Detail)
    const hvacGeo = makeRoundedBox(1.45 * S, 0.78 * S, 1.10 * S, 0.06 * S, 1, smooth);
    for (const [hi, hx] of [[1, -3.4 * S], [2, 3.4 * S]]) {
        const hvac = makeMesh(`station_roof_hvac_${hi}`, hvacGeo, matSteel);
        hvac.position.set(hx, setbackBaseY + L.setbackH + 0.35 * S, -(L.setbackD * 0.36));
        animGroup.add(hvac);
    }
    hvacGeo.dispose();

    // 8. Plaza Bollards & Asymmetric Flagpole (+X Front Plaza)
    const bollardGeo = makeLatheProfile([
        [0, 0], [L.rBollard * 1.15, 0], [L.rBollard, 0.12 * S],
        [L.rBollard * 0.92, 0.78 * S], [L.rBollard * 0.65, 0.92 * S], [0, 0.95 * S]
    ], 10);
    for (const [bi, bx] of [[1, -4.8 * S], [2, -3.2 * S], [3, 3.2 * S], [4, 4.8 * S]]) {
        const bol = makeMesh(`station_plaza_bollard_${bi}`, bollardGeo, matSteel);
        bol.position.set(bx, L.plinthH - 0.04 * S, L.plinthD * 0.44);
        animGroup.add(bol);
    }
    bollardGeo.dispose();

    const flagX = L.plinthW * 0.38;
    const flagZ = L.plinthD * 0.38;
    const flagPole = makeMesh('station_flagpole_mast', makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.10 * S, 0.35 * S], [0.06 * S, 5.2 * S], [0, 5.25 * S]
    ], 8), matSteel);
    flagPole.position.set(flagX, L.plinthH - 0.04 * S, flagZ);
    const flagFinial = makeMesh('station_flagpole_finial', new THREE.SphereGeometry(0.14 * S, 8, 6), matBrass);
    flagFinial.position.set(flagX, L.plinthH + 5.28 * S, flagZ);
    const flagBanner = makeMesh('station_flag_banner', makeRoundedBox(1.45 * S, 0.88 * S, 0.06 * S, 0.02 * S, 1, smooth), matBlue);
    flagBanner.position.set(flagX + 0.72 * S, L.plinthH + 4.65 * S, flagZ);
    animGroup.add(flagPole, flagFinial, flagBanner);

    // 9. Optional Emergency Precinct Beacons & Plaza Floodlights (Structure Knob)
    if (hasFloodlights) {
        const postGeo = makeRoundedBox(0.42 * S, 1.35 * S, 0.42 * S, 0.06 * S, 1, smooth);
        const globeGeo = new THREE.SphereGeometry(0.24 * S, 10, 8);
        for (const [idx, fx, fz] of [
            [1, -0.84, 0.82],
            [2, 0.84, 0.82],
            [3, -0.84, -0.82],
            [4, 0.84, -0.82]
        ]) {
            const post = makeMesh(`station_floodlight_post_${idx}`, postGeo, matDark);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.30 * S, embed: 0.04 * S });
            animGroup.add(post);
            const globe = makeMesh(`station_floodlight_globe_${idx}`, globeGeo, matBeaconBlue, false);
            globe.position.set(post.position.x, post.position.y + 0.82 * S, post.position.z);
            animGroup.add(globe);
        }
        postGeo.dispose();

        // Twin Classic Police Precinct Blue Globes flanking the Portico
        const lightbarGeo = makeRoundedBox(0.92 * S, 0.28 * S, 0.32 * S, 0.06 * S, 1, smooth);
        const barBlue = makeMesh('station_portico_beacon_l', lightbarGeo, matBeaconBlue, false);
        barBlue.position.set(L.porticoW * 0.34, podiumBaseY + L.porticoH + 1.14 * S, L.podiumD * 0.5 + L.porticoD - 0.18 * S);
        const barRed = makeMesh('station_portico_beacon_r', lightbarGeo, matBeaconRed, false);
        barRed.position.set(-L.porticoW * 0.34, podiumBaseY + L.porticoH + 1.14 * S, L.podiumD * 0.5 + L.porticoD - 0.18 * S);
        animGroup.add(barBlue, barRed);
        lightbarGeo.dispose();
        globeGeo.dispose();
    }

    // 10. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.podiumD * 0.5 + L.porticoD + 0.65 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, pentTopY + 0.24 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('wall_mount', animGroup, [-(L.plinthW * 0.36), L.plinthH + 1.4 * S, L.podiumD * 0.5 + 0.15 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(plinth, { name: 'col_station_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(podium, { name: 'col_station_podium', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([setback, tower, penthouse], { name: 'col_station_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}