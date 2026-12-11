// Asset: pacific_bank_facade | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Monumental neoclassical civic bank facade with Corinthian colonnade, recessed brass vestibule, and Beaux-Arts clock cupola.

export const meta = {
    id: 'pacific_bank_facade',
    name: 'Pacific Bank Facade',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 11.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'civic_facade', 'night_beacon'],
    sceneTags: ['landmark', 'bank', 'facade', 'neoclassical', 'city', 'architecture', 'civic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'limestone_brass', options: ['limestone_brass', 'granite_bronze', 'sandstone_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cupolaRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasSideWings: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pacific Limestone Flagship', values: { colorway: 'limestone_brass', accentColor: '', cupolaRatio: 1.0, hasSideWings: true, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Historic Corner Branch', values: { colorway: 'sandstone_copper', accentColor: '', cupolaRatio: 0.85, hasSideWings: false, hasFloodlights: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Grand Federal Exchange', values: { colorway: 'limestone_brass', accentColor: '', cupolaRatio: 1.2, hasSideWings: true, hasFloodlights: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Night Vault Illumination', values: { colorway: 'granite_bronze', accentColor: '#FFBE42', cupolaRatio: 1.05, hasSideWings: true, hasFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Downtown Granite Tower', values: { colorway: 'granite_bronze', accentColor: '#00E5FF', cupolaRatio: 1.15, hasSideWings: false, hasFloodlights: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_city_asphalt_road', 'golden_patrol_cruiser', 'bank_vault_door', 'brass_street_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout, inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeSubdividedSheet, bakeConvexEdgeHighlight, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['limestone_brass', 'granite_bronze', 'sandstone_copper'], 'limestone_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cupolaRatio = clamp(options.cupolaRatio, 0.85, 1.2, 1.0);
    const hasSideWings = options.hasSideWings !== undefined ? Boolean(options.hasSideWings) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, cupolaRatio, hasSideWings, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        limestone_brass: { stone: '#E6DFD1', granite: '#6E737B', dome: '#4F7A6F', brass: '#D4A24C', bronze: '#383D44', banner: '#234C8A', glow: '#FFAD42' },
        granite_bronze: { stone: '#8E949E', granite: '#434952', dome: '#394652', brass: '#C49A52', bronze: '#262B32', banner: '#8C2D38', glow: '#FFBE42' },
        sandstone_copper: { stone: '#D7BC93', granite: '#786655', dome: '#5C8A78', brass: '#C98A42', bronze: '#473628', banner: '#2B6E52', glow: '#FFB347' }
    };
    const pal = PALETTES[colorway] || PALETTES.limestone_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        podiumW: 16.4 * S,
        podiumD: 12.6 * S,
        podiumH: 2.1 * S,
        coreW: 15.0 * S,
        coreD: 9.6 * S,
        coreH: 13.4 * S,
        porticoD: 2.6 * S,
        entabH: 1.65 * S,
        corniceH: 0.56 * S,
        pedimentH: 3.1 * S,
        wingW: 4.5 * S,
        wingD: 8.6 * S,
        wingH: 11.4 * S,
        wingPlinthH: 1.65 * S,
        drumW: 7.4 * S,
        drumH: 3.2 * S * cupolaRatio,
        domeH: 3.9 * S * cupolaRatio,
        lanternH: 1.85 * S * cupolaRatio,
        finialH: 1.65 * S * cupolaRatio,
        rCol: 0.44 * S,
        rDome: 3.15 * S,
        rClock: 1.12 * S,
        rGlobe: 0.28 * S,
        rMast: 0.08 * S,
        hasSideWings,
        hasFloodlights
    });

    const coreBaseY = L.podiumH - 0.04 * S;
    const coreTopY = coreBaseY + L.coreH;
    const coreFrontZ = L.coreD * 0.5;
    const coreRearZ = -L.coreD * 0.5;
    const porticoFrontZ = coreFrontZ + L.porticoD;
    const entabBaseY = coreTopY - 0.04 * S;
    const corniceY = entabBaseY + L.entabH;
    const roofDeckY = corniceY + L.corniceH * 0.5;
    const drumBaseY = roofDeckY - 0.05 * S;
    const domeBaseY = drumBaseY + L.drumH - 0.04 * S;
    const lanternBaseY = domeBaseY + L.domeH - 0.06 * S;
    const finialBaseY = lanternBaseY + L.lanternH - 0.04 * S;
    const spireTopY = finialBaseY + L.finialH;

    const matStone = makeMat('mat_bank_stone', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matGranite = makeMat('mat_bank_granite', 'stone_mineral', { color: pal.granite, roughness: 0.90, metalness: 0.03, weathering: roleProfile.weatheringPreset });
    const matDome = makeMat('mat_bank_dome', 'secondary_trim', { color: pal.dome, roughness: 0.56, metalness: 0.34, hdrMetalness: 0.68, microTexture: true, microKind: 'panel_lines' });
    const matBrass = makeMat('mat_bank_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matBronze = makeMat('mat_bank_bronze', 'metal_hardware', { color: pal.bronze, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
    const matBanner = makeMat('mat_bank_banner', 'cloth_accent', { color: pal.banner, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'cloth_fold' });
    const matGlass = makeMat('mat_bank_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.68, depthWrite: false });
    const matGlow = makeMat('mat_bank_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matFriezeSign = makeCanvasDecal('mat_bank_frieze_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242930';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.strokeStyle = pal.stone;
        ctx2d.lineWidth = 2;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 54px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PACIFIC BANK', w * 0.5, h * 0.44, w - 64);
        ctx2d.fillStyle = '#E6DFD1';
        ctx2d.font = '600 22px Georgia, serif';
        ctx2d.fillText('TRUST  ·  EST. 1924  ·  RESERVE', w * 0.5, h * 0.76, w - 84);
    }, {
        width: 512, height: 160, roughness: 0.36, metalness: 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.92, nightUseAccent: true
    });

    const matClockFace = makeCanvasDecal('mat_bank_clock_face', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx2d.fillStyle = '#FAF3E0';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#2C323A';
        ctx2d.lineWidth = 14;
        ctx2d.stroke();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
            const r0 = i % 3 === 0 ? r * 0.66 : r * 0.74;
            const r1 = r * 0.84;
            ctx2d.strokeStyle = '#1E2329';
            ctx2d.lineWidth = i % 3 === 0 ? 10 : 5;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#1B2026';
        ctx2d.lineCap = 'round';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx - r * 0.36, cy - r * 0.24);
        ctx2d.stroke();
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + r * 0.42, cy - r * 0.38);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 18, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.28, metalness: 0.12,
        dayEmissive: '#FFF5DC', dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.limestone_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bank_stone) matByName.mat_bank_stone.color.set(p.stone);
        if (matByName.mat_bank_granite) matByName.mat_bank_granite.color.set(p.granite);
        if (matByName.mat_bank_dome) matByName.mat_bank_dome.color.set(p.dome);
        if (matByName.mat_bank_brass) matByName.mat_bank_brass.color.set(p.brass);
        if (matByName.mat_bank_bronze) matByName.mat_bank_bronze.color.set(p.bronze);
        if (matByName.mat_bank_banner) matByName.mat_bank_banner.color.set(p.banner);
        if (matByName.mat_bank_glow) {
            matByName.mat_bank_glow.color.set(g);
            setDayEmissive(matByName.mat_bank_glow, g, 0.24);
            setNightEmissive(matByName.mat_bank_glow, g, 1.55);
        }
        if (matByName.mat_bank_frieze_sign) {
            setDayEmissive(matByName.mat_bank_frieze_sign, g, 0.14);
            setNightEmissive(matByName.mat_bank_frieze_sign, g, 0.92);
        }
        if (matByName.mat_bank_clock_face) {
            setNightEmissive(matByName.mat_bank_clock_face, g, 1.05);
        }
    });

    const mainHallGroup = makeGroup('bank_main_hall_group');
    animGroup.add(mainHallGroup);

    const podium = markNamedPart(makeMesh('bank_granite_podium', makeRoundedBox(L.podiumW, L.podiumH, L.podiumD, 0.14 * S, 2, 2.5), matGranite));
    podium.position.set(0, L.podiumH * 0.5, L.porticoD * 0.45);
    mainHallGroup.add(podium);

    const podiumLip = makeMesh('bank_podium_cap_trim', makeRoundedBox(L.podiumW + 0.28 * S, 0.26 * S, L.podiumD + 0.28 * S, 0.06 * S, 1, 2.5), matStone);
    podiumLip.position.set(0, L.podiumH - 0.10 * S, L.porticoD * 0.45);
    mainHallGroup.add(podiumLip);

    const stairCount = 4;
    const stairStartZ = L.porticoD * 0.45 + L.podiumD * 0.5;
    for (let si = 0; si < stairCount; si++) {
        const stepH = L.podiumH * ((stairCount - si) / stairCount);
        const stepD = 0.72 * S;
        const stepW = 10.6 * S + si * 0.14 * S;
        const tread = makeMesh(`bank_front_step_${si + 1}`, makeRoundedBox(stepW, stepH, stepD, 0.05 * S, 1, 2.5), matGranite);
        tread.position.set(0, stepH * 0.5, stairStartZ + stepD * (si + 0.5) - 0.04 * S);
        mainHallGroup.add(tread);
    }

    const cheekW = 1.45 * S;
    const cheekH = L.podiumH + 0.42 * S;
    const cheekD = stairCount * 0.72 * S + 0.48 * S;
    const cheekGeo = makeRoundedBox(cheekW, cheekH, cheekD, 0.09 * S, 2, 2.5);
    const cheekCapGeo = makeRoundedBox(cheekW + 0.20 * S, 0.22 * S, cheekD + 0.20 * S, 0.05 * S, 1, 2.5);
    const cheekWalls = [];
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cw = markNamedPart(makeMesh(`bank_stair_cheek_${tag}`, cheekGeo, matGranite));
        cw.position.set(sx * 6.25 * S, cheekH * 0.5, stairStartZ + cheekD * 0.5 - 0.22 * S);
        mainHallGroup.add(cw);
        const cap = makeMesh(`bank_stair_cheek_cap_${tag}`, cheekCapGeo, matStone);
        cap.position.set(cw.position.x, cheekH + 0.08 * S, cw.position.z);
        mainHallGroup.add(cap);
        cheekWalls.push(cap);
    }
    cheekGeo.dispose();
    cheekCapGeo.dispose();

    const coreBody = markNamedPart(makeMesh('bank_main_hall', bakeConvexEdgeHighlight(makeRoundedBox(L.coreW, L.coreH, L.coreD, 0.14 * S, 2, 2.55)), matStone));
    coreBody.position.set(0, coreBaseY + L.coreH * 0.5, 0);
    mainHallGroup.add(coreBody);

    const rustBase = makeMesh('bank_rusticated_belt', makeRoundedBox(L.coreW + 0.22 * S, 3.6 * S, L.coreD + 0.22 * S, 0.10 * S, 1, 2.5), matGranite);
    rustBase.position.set(0, coreBaseY + 1.8 * S, 0);
    mainHallGroup.add(rustBase);

    const stringCourse = makeMesh('bank_string_course', makeRoundedBox(L.coreW + 0.36 * S, 0.36 * S, L.coreD + 0.36 * S, 0.06 * S, 1, 2.5), matStone);
    stringCourse.position.set(0, coreBaseY + 3.72 * S, 0);
    mainHallGroup.add(stringCourse);

    const vestibuleW = 4.6 * S;
    const vestibuleH = 6.2 * S;
    const vestibuleD = 0.92 * S;
    const vestibule = markNamedPart(makeMesh('bank_entry_vestibule', makeRecessedPanel(vestibuleW, vestibuleH, vestibuleD, 0.52 * S, 0.66 * S, 0.07 * S), matGranite));
    vestibule.position.set(0, coreBaseY + vestibuleH * 0.5 + 0.02 * S, coreFrontZ + vestibuleD * 0.5 - 0.06 * S);
    mainHallGroup.add(vestibule);

    const lobbyGlow = makeMesh('bank_vestibule_lobby_glow', makeRoundedBox(vestibuleW - 1.16 * S, vestibuleH - 1.12 * S, 0.12 * S, 0.03 * S, 1, 2.5), matGlow, false);
    lobbyGlow.position.set(0, coreBaseY + vestibuleH * 0.5 + 0.02 * S, coreFrontZ + 0.24 * S);
    mainHallGroup.add(lobbyGlow);

    const doorW = 1.62 * S;
    const doorH = 4.55 * S;
    const doorGeo = makeRoundedBox(doorW, doorH, 0.18 * S, 0.04 * S, 1, 2.5);
    const barGeo = makeRoundedBox(0.95 * S, 0.10 * S, 0.14 * S, 0.03 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const door = markNamedPart(makeMesh(`bank_bronze_door_${tag}`, doorGeo, matBronze));
        door.position.set(sx * (doorW * 0.5 + 0.04 * S), coreBaseY + doorH * 0.5 + 0.10 * S, coreFrontZ + 0.44 * S);
        mainHallGroup.add(door);
        const pushBar = makeMesh(`bank_door_pushbar_${tag}`, barGeo, matBrass);
        pushBar.position.set(door.position.x, coreBaseY + 1.48 * S, coreFrontZ + 0.56 * S);
        mainHallGroup.add(pushBar);
    }
    doorGeo.dispose();
    barGeo.dispose();

    const archPts = [];
    const archSegs = lodSeg(12, 8);
    const archR = 2.05 * S;
    for (let ai = 0; ai <= archSegs; ai++) {
        const ang = (ai / archSegs) * Math.PI;
        archPts.push([Math.cos(ang) * archR, Math.sin(ang) * archR]);
    }
    const fanlightGeo = makeBeveledExtrude(archPts, 0.42 * S, 0.06 * S, { bevelSegments: 2 });
    const fanlightFrame = markNamedPart(makeMesh('bank_entry_fanlight_arch', fanlightGeo, matBrass));
    fanlightFrame.position.set(0, coreBaseY + vestibuleH - 0.14 * S, coreFrontZ + 0.28 * S);
    mainHallGroup.add(fanlightFrame);
    fanlightGeo.dispose();

    const fanGlassPts = [];
    const fanInnerR = 1.68 * S;
    for (let ai = 0; ai <= archSegs; ai++) {
        const ang = (ai / archSegs) * Math.PI;
        fanGlassPts.push([Math.cos(ang) * fanInnerR, Math.sin(ang) * fanInnerR]);
    }
    const fanGlassGeo = makeBeveledExtrude(fanGlassPts, 0.16 * S, 0.02 * S, { bevelSegments: 1 });
    const fanGlass = makeMesh('bank_entry_fanlight_glow', fanGlassGeo, matGlow, false);
    fanGlass.position.set(0, coreBaseY + vestibuleH - 0.14 * S, coreFrontZ + 0.44 * S);
    mainHallGroup.add(fanGlass);
    fanGlassGeo.dispose();

    const tellerFrameGeo = makeRecessedPanel(2.35 * S, 6.4 * S, 0.42 * S, 0.24 * S, 0.24 * S, 0.04 * S);
    const tellerGlowGeo = makeRoundedBox(1.80 * S, 5.82 * S, 0.10 * S, 0.02 * S, 1, 2.5);
    const mullionVGeo = makeRoundedBox(0.12 * S, 5.80 * S, 0.16 * S, 0.02 * S, 1, 2.5);
    const mullionHGeo = makeRoundedBox(1.82 * S, 0.12 * S, 0.18 * S, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const wx = sx * 4.75 * S;
        const wy = coreBaseY + 6.95 * S;
        const frame = makeMesh(`bank_portico_window_frame_${tag}`, tellerFrameGeo, matBronze);
        frame.position.set(wx, wy, coreFrontZ + 0.18 * S);
        mainHallGroup.add(frame);
        const wGlow = makeMesh(`bank_portico_window_glow_${tag}`, tellerGlowGeo, matGlow, false);
        wGlow.position.set(wx, wy, coreFrontZ + 0.22 * S);
        mainHallGroup.add(wGlow);
        const mv = makeMesh(`bank_portico_mullion_v_${tag}`, mullionVGeo, matBronze);
        mv.position.set(wx, wy, coreFrontZ + 0.30 * S);
        mainHallGroup.add(mv);
        const mh = makeMesh(`bank_portico_mullion_h_${tag}`, mullionHGeo, matBronze);
        mh.position.set(wx, wy + 0.55 * S, coreFrontZ + 0.32 * S);
        mainHallGroup.add(mh);
    }
    tellerFrameGeo.dispose();
    tellerGlowGeo.dispose();
    mullionVGeo.dispose();
    mullionHGeo.dispose();

    const colH = L.coreH - 0.10 * S;
    const rC = L.rCol;
    const colProfile = [
        [0, 0],
        [rC * 1.48, 0],
        [rC * 1.48, 0.42 * S],
        [rC * 1.24, 0.58 * S],
        [rC * 1.30, 0.78 * S],
        [rC * 1.06, 0.98 * S],
        [rC * 1.02, colH * 0.35],
        [rC * 0.92, colH * 0.78],
        [rC * 0.86, colH - 1.05 * S],
        [rC * 1.02, colH - 0.88 * S],
        [rC * 1.28, colH - 0.42 * S],
        [rC * 1.46, colH - 0.26 * S],
        [rC * 1.46, colH],
        [0, colH]
    ];
    const colGeo = makeLatheProfile(colProfile, lodSeg(14, 10));
    const colXs = [-6.25, -3.95, -1.65, 1.65, 3.95, 6.25];
    for (let ci = 0; ci < colXs.length; ci++) {
        const col = markNamedPart(makeMesh(`bank_portico_column_${ci + 1}`, colGeo, matStone));
        col.position.set(colXs[ci] * S, coreBaseY + 0.02 * S, porticoFrontZ - 0.55 * S);
        mainHallGroup.add(col);
    }
    colGeo.dispose();

    const entabW = L.coreW + 0.72 * S;
    const entabD = L.coreD + L.porticoD + 0.36 * S;
    const entabZ = L.porticoD * 0.5;
    const entablature = markNamedPart(makeMesh('bank_entablature_frieze', makeRoundedBox(entabW, L.entabH, entabD, 0.09 * S, 2, 2.5), matStone));
    entablature.position.set(0, entabBaseY + L.entabH * 0.5, entabZ);
    mainHallGroup.add(entablature);

    mountSurfaceDecal('bank_pacific_frieze_plaque', entablature, matFriezeSign, [7.6 * S, 1.28 * S], {
        face: '+z', surfaceOffset: 0.026 * S, parent: mainHallGroup
    });

    const cornice = markNamedPart(makeMesh('bank_roof_cornice', makeRoundedBox(entabW + 0.76 * S, L.corniceH, entabD + 0.72 * S, 0.08 * S, 2, 2.5), matStone));
    cornice.position.set(0, corniceY + L.corniceH * 0.25, entabZ);
    mainHallGroup.add(cornice);

    const pedHalfW = entabW * 0.5 + 0.24 * S;
    const pedGeo = makeBeveledExtrude([[-pedHalfW, 0], [pedHalfW, 0], [0, L.pedimentH]], 1.45 * S, 0.12 * S, { bevelSegments: 2 });
    const pediment = markNamedPart(makeMesh('bank_front_pediment', pedGeo, matStone));
    pediment.position.set(0, corniceY + L.corniceH * 0.45, porticoFrontZ - 0.55 * S);
    mainHallGroup.add(pediment);
    pedGeo.dispose();

    const tympHalfW = pedHalfW * 0.76;
    const tympGeo = makeBeveledExtrude([[-tympHalfW, 0], [tympHalfW, 0], [0, L.pedimentH * 0.74]], 0.28 * S, 0.04 * S, { bevelSegments: 1 });
    const tympanum = makeMesh('bank_pediment_tympanum', tympGeo, matGranite);
    tympanum.position.set(0, corniceY + L.corniceH * 0.45 + 0.26 * S, porticoFrontZ + 0.14 * S);
    mainHallGroup.add(tympanum);
    tympGeo.dispose();

    const medGeo = makeLatheProfile([
        [0, 0], [0.92 * S, 0], [0.96 * S, 0.10 * S], [0.76 * S, 0.22 * S], [0.45 * S, 0.26 * S], [0, 0.28 * S]
    ], lodSeg(14, 10));
    medGeo.rotateX(Math.PI * 0.5);
    const medallion = markNamedPart(makeMesh('bank_pediment_medallion', medGeo, matBrass));
    medallion.position.set(0, corniceY + L.corniceH * 0.45 + L.pedimentH * 0.38, porticoFrontZ + 0.30 * S);
    mainHallGroup.add(medallion);
    medGeo.dispose();

    const paraH = 1.25 * S;
    const paraFrontL = makeMesh('bank_parapet_side_l', makeRoundedBox(0.54 * S, paraH, entabD - 2.2 * S, 0.06 * S, 1, 2.5), matStone);
    paraFrontL.position.set(entabW * 0.5 - 0.32 * S, roofDeckY + paraH * 0.5 - 0.04 * S, entabZ - 0.75 * S);
    const paraFrontR = makeMesh('bank_parapet_side_r', makeRoundedBox(0.54 * S, paraH, entabD - 2.2 * S, 0.06 * S, 1, 2.5), matStone);
    paraFrontR.position.set(-entabW * 0.5 + 0.32 * S, roofDeckY + paraH * 0.5 - 0.04 * S, entabZ - 0.75 * S);
    const paraRear = makeMesh('bank_parapet_rear', makeRoundedBox(entabW - 1.2 * S, paraH, 0.54 * S, 0.06 * S, 1, 2.5), matStone);
    paraRear.position.set(0, roofDeckY + paraH * 0.5 - 0.04 * S, coreRearZ + 0.14 * S);
    mainHallGroup.add(paraFrontL, paraFrontR, paraRear);

    const rearBay = markNamedPart(makeMesh('bank_rear_vault_bay', makeRecessedPanel(5.2 * S, 4.4 * S, 0.72 * S, 0.46 * S, 0.44 * S, 0.06 * S, { face: '-z' }), matGranite));
    rearBay.position.set(0, coreBaseY + 2.22 * S, coreRearZ - 0.30 * S);
    mainHallGroup.add(rearBay);

    const shutterGeo = makeRoundedBox(2.05 * S, 3.45 * S, 0.16 * S, 0.03 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const sh = makeMesh(`bank_rear_security_shutter_${sx > 0 ? 'l' : 'r'}`, shutterGeo, matBronze);
        sh.position.set(sx * 1.08 * S, coreBaseY + 2.22 * S, coreRearZ - 0.24 * S);
        mainHallGroup.add(sh);
    }
    shutterGeo.dispose();

    const rearPilGeo = makeRoundedBox(0.86 * S, L.coreH - 0.35 * S, 0.46 * S, 0.08 * S, 1, 2.5);
    for (const rx of [-5.8, -2.9, 2.9, 5.8]) {
        const rp = makeMesh(`bank_rear_pilaster_${rx > 0 ? 'l' : 'r'}_${Math.abs(rx)}`, rearPilGeo, matStone);
        rp.position.set(rx * S, coreBaseY + L.coreH * 0.5, coreRearZ - 0.16 * S);
        mainHallGroup.add(rp);
    }
    rearPilGeo.dispose();

    const rearWinGeo = makeRoundedBox(1.85 * S, 3.6 * S, 0.22 * S, 0.04 * S, 1, 2.5);
    const rearWinGlowGeo = makeRoundedBox(1.42 * S, 3.12 * S, 0.12 * S, 0.02 * S, 1, 2.5);
    for (const rx of [-4.35, 0, 4.35]) {
        const rw = makeMesh(`bank_rear_upper_win_${rx}`, rearWinGeo, matBronze);
        rw.position.set(rx * S, coreBaseY + 8.6 * S, coreRearZ - 0.08 * S);
        const rwg = makeMesh(`bank_rear_upper_glow_${rx}`, rearWinGlowGeo, matGlow, false);
        rwg.position.set(rx * S, coreBaseY + 8.6 * S, coreRearZ - 0.14 * S);
        mainHallGroup.add(rw, rwg);
    }
    rearWinGeo.dispose();
    rearWinGlowGeo.dispose();

    const cupolaGroup = makeGroup('bank_cupola_group');
    animGroup.add(cupolaGroup);

    const drum = markNamedPart(makeMesh('bank_cupola_drum', makeRoundedBox(L.drumW, L.drumH, L.drumW, 0.22 * S, 2, 2.5), matStone));
    drum.position.set(0, drumBaseY + L.drumH * 0.5, -0.35 * S);
    cupolaGroup.add(drum);

    const drumCornice = makeMesh('bank_cupola_drum_cornice', makeRoundedBox(L.drumW + 0.52 * S, 0.36 * S, L.drumW + 0.52 * S, 0.07 * S, 1, 2.5), matStone);
    drumCornice.position.set(0, domeBaseY - 0.10 * S, -0.35 * S);
    cupolaGroup.add(drumCornice);

    const dPilGeo = makeRoundedBox(0.72 * S, L.drumH - 0.22 * S, 0.72 * S, 0.08 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const dp = makeMesh(`bank_drum_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, dPilGeo, matGranite);
            dp.position.set(sx * (L.drumW * 0.47), drumBaseY + L.drumH * 0.5, -0.35 * S + sz * (L.drumW * 0.47));
            cupolaGroup.add(dp);
        }
    }
    dPilGeo.dispose();

    const bezelGeo = makeLatheProfile([
        [0, 0], [L.rClock * 1.12, 0], [L.rClock * 1.16, 0.14 * S], [L.rClock * 1.04, 0.26 * S], [0, 0.26 * S]
    ], lodSeg(18, 12));
    bezelGeo.rotateX(Math.PI * 0.5);
    const frontBezel = markNamedPart(makeMesh('bank_clock_bezel_front', bezelGeo, matBrass));
    frontBezel.position.set(0, drumBaseY + L.drumH * 0.52, -0.35 * S + L.drumW * 0.5 - 0.02 * S);
    cupolaGroup.add(frontBezel);
    mountSurfaceDecal('bank_clock_dial_front', frontBezel, matClockFace, [L.rClock * 1.84, L.rClock * 1.84], {
        face: '+z', shape: 'circle', surfaceOffset: 0.022 * S, parent: cupolaGroup
    });

    const rearBezel = makeMesh('bank_clock_bezel_rear', bezelGeo, matBrass);
    rearBezel.rotation.y = Math.PI;
    rearBezel.position.set(0, drumBaseY + L.drumH * 0.52, -0.35 * S - L.drumW * 0.5 + 0.02 * S);
    cupolaGroup.add(rearBezel);
    mountSurfaceDecal('bank_clock_dial_rear', rearBezel, matClockFace, [L.rClock * 1.84, L.rClock * 1.84], {
        face: '-z', shape: 'circle', surfaceOffset: 0.022 * S, parent: cupolaGroup
    });
    bezelGeo.dispose();

    const rD = L.rDome;
    const domePts = [
        [0, 0],
        [rD * 1.04, 0],
        [rD * 1.04, 0.22 * S],
        [rD * 0.96, L.domeH * 0.24],
        [rD * 0.80, L.domeH * 0.54],
        [rD * 0.54, L.domeH * 0.80],
        [rD * 0.34, L.domeH * 0.96],
        [rD * 0.34, L.domeH],
        [0, L.domeH]
    ];
    const domeGeo = makeLatheProfile(domePts, lodSeg(16, 12));
    const dome = markNamedPart(makeMesh('bank_copper_dome', domeGeo, matDome));
    dome.position.set(0, domeBaseY, -0.35 * S);
    cupolaGroup.add(dome);
    domeGeo.dispose();

    const ribGeo = makeRoundedBox(0.24 * S, L.domeH * 0.88, 0.24 * S, 0.05 * S, 1, 2.5, 0.45);
    for (let ri = 0; ri < 4; ri++) {
        const ang = (ri * Math.PI) * 0.5 + Math.PI * 0.25;
        const rib = makeMesh(`bank_dome_rib_${ri + 1}`, ribGeo, matBrass);
        rib.position.set(Math.cos(ang) * rD * 0.64, domeBaseY + L.domeH * 0.45, -0.35 * S + Math.sin(ang) * rD * 0.64);
        rib.rotation.y = -ang;
        cupolaGroup.add(rib);
    }
    ribGeo.dispose();

    const lanternBase = makeMesh('bank_cupola_lantern_core', makeRoundedBox(1.85 * S, L.lanternH, 1.85 * S, 0.14 * S, 1, 2.5), matBrass);
    lanternBase.position.set(0, lanternBaseY + L.lanternH * 0.5, -0.35 * S);
    const lanternGlow = makeMesh('bank_cupola_lantern_glow', makeRoundedBox(1.94 * S, L.lanternH * 0.58, 1.94 * S, 0.10 * S, 1, 2.5), matGlow, false);
    lanternGlow.position.set(0, lanternBaseY + L.lanternH * 0.52, -0.35 * S);
    cupolaGroup.add(lanternBase, lanternGlow);

    const finialGeo = makeLatheProfile([
        [0, 0], [0.95 * S, 0], [0.68 * S, L.finialH * 0.22], [0.24 * S, L.finialH * 0.48],
        [0.10 * S, L.finialH * 0.92], [0.16 * S, L.finialH], [0, L.finialH]
    ], lodSeg(12, 8));
    const finial = markNamedPart(makeMesh('bank_cupola_finial', finialGeo, matBrass));
    finial.position.set(0, finialBaseY, -0.35 * S);
    cupolaGroup.add(finial);
    finialGeo.dispose();

    const beacon = makeMesh('bank_spire_beacon', new THREE.SphereGeometry(0.28 * S, 10, 8), matGlow, false);
    beacon.position.set(0, spireTopY + 0.18 * S, -0.35 * S);
    cupolaGroup.add(beacon);

    const mastH = 4.6 * S;
    const mastGeo = makeLatheProfile([
        [0, 0], [L.rMast * 1.9, 0], [L.rMast * 1.4, 0.45 * S], [L.rMast, mastH * 0.5], [L.rMast * 0.65, mastH], [0, mastH]
    ], lodSeg(10, 8));
    const flagpole = markNamedPart(makeMesh('bank_asymmetric_flagpole', mastGeo, matBrass));
    flagpole.position.set(entabW * 0.5 - 0.55 * S, roofDeckY + paraH - 0.12 * S, coreFrontZ - 1.2 * S);
    mainHallGroup.add(flagpole);
    mastGeo.dispose();

    const flagGeo = makeSubdividedSheet(2.15 * S, 1.18 * S, 0.05 * S, { segX: 8, segY: 4, curveZ: 0.22 * S, pleatAmp: 0.08 * S, pleatCount: 2, centered: false });
    const flagMesh = markNamedPart(makeMesh('bank_civic_banner_flag', flagGeo, matBanner));
    flagMesh.position.set(flagpole.position.x + L.rMast * 0.6, flagpole.position.y + mastH - 0.15 * S, flagpole.position.z);
    mainHallGroup.add(flagMesh);
    flagGeo.dispose();

    const roofVent = makeMesh('bank_roof_service_cupola', makeRoundedBox(2.2 * S, 1.35 * S, 1.85 * S, 0.10 * S, 1, 2.5), matGranite);
    roofVent.position.set(-entabW * 0.34, roofDeckY + 0.64 * S, coreRearZ + 2.15 * S);
    const roofVentCap = makeMesh('bank_roof_service_cap', makeRoundedBox(2.48 * S, 0.24 * S, 2.12 * S, 0.05 * S, 1, 2.5), matDome);
    roofVentCap.position.set(roofVent.position.x, roofDeckY + 1.34 * S, roofVent.position.z);
    mainHallGroup.add(roofVent, roofVentCap);

    const wingGroups = [];
    if (L.hasSideWings) {
        const wingPlinthGeo = makeRoundedBox(L.wingW + 0.45 * S, L.wingPlinthH, L.wingD + 0.65 * S, 0.10 * S, 1, 2.5);
        const wingBodyGeo = makeRoundedBox(L.wingW, L.wingH, L.wingD, 0.12 * S, 2, 2.55);
        const wingCorniceGeo = makeRoundedBox(L.wingW + 0.58 * S, 0.48 * S, L.wingD + 0.58 * S, 0.07 * S, 1, 2.5);
        const wingParaGeo = makeRoundedBox(L.wingW - 0.16 * S, 0.92 * S, L.wingD - 0.16 * S, 0.06 * S, 1, 2.5);
        const wingWinFrameGeo = makeRecessedPanel(2.25 * S, 5.4 * S, 0.40 * S, 0.24 * S, 0.22 * S, 0.04 * S);
        const wingWinGlowGeo = makeRoundedBox(1.70 * S, 4.85 * S, 0.10 * S, 0.02 * S, 1, 2.5);
        const wingGlassGeo = makeRoundedBox(1.74 * S, 4.88 * S, 0.06 * S, 0.02 * S, 1, 2.5);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const wg = makeGroup(`bank_wing_group_${tag}`);
            const wx = sx * (L.coreW * 0.5 + L.wingW * 0.5 - 0.16 * S);
            const wz = -0.35 * S;

            const wPlinth = makeMesh(`bank_wing_plinth_${tag}`, wingPlinthGeo, matGranite);
            wPlinth.position.set(wx, L.wingPlinthH * 0.5, wz);
            wg.add(wPlinth);

            const wBody = markNamedPart(makeMesh(`bank_wing_body_${tag}`, wingBodyGeo, matStone));
            wBody.position.set(wx, L.wingPlinthH + L.wingH * 0.5 - 0.04 * S, wz);
            wg.add(wBody);

            const wCornice = makeMesh(`bank_wing_cornice_${tag}`, wingCorniceGeo, matStone);
            wCornice.position.set(wx, L.wingPlinthH + L.wingH + 0.12 * S, wz);
            wg.add(wCornice);

            const wPara = makeMesh(`bank_wing_parapet_${tag}`, wingParaGeo, matGranite);
            wPara.position.set(wx, L.wingPlinthH + L.wingH + 0.72 * S, wz);
            wg.add(wPara);

            const wfFront = makeMesh(`bank_wing_win_front_${tag}`, wingWinFrameGeo, matBronze);
            wfFront.position.set(wx, L.wingPlinthH + L.wingH * 0.54, wz + L.wingD * 0.5 + 0.14 * S);
            const wGlowFront = makeMesh(`bank_wing_glow_front_${tag}`, wingWinGlowGeo, matGlow, false);
            wGlowFront.position.set(wx, wfFront.position.y, wz + L.wingD * 0.5 + 0.18 * S);
            const wGlassFront = makeMesh(`bank_wing_glass_front_${tag}`, wingGlassGeo, matGlass, false);
            wGlassFront.position.set(wx, wfFront.position.y, wz + L.wingD * 0.5 + 0.28 * S);
            wg.add(wfFront, wGlowFront, wGlassFront);

            const wfRear = makeMesh(`bank_wing_win_rear_${tag}`, wingWinFrameGeo, matBronze);
            wfRear.rotation.y = Math.PI;
            wfRear.position.set(wx, wfFront.position.y, wz - L.wingD * 0.5 - 0.14 * S);
            const wGlowRear = makeMesh(`bank_wing_glow_rear_${tag}`, wingWinGlowGeo, matGlow, false);
            wGlowRear.position.set(wx, wfFront.position.y, wz - L.wingD * 0.5 - 0.18 * S);
            wg.add(wfRear, wGlowRear);

            animGroup.add(wg);
            wingGroups.push({ tag, group: wg });
        }
        wingPlinthGeo.dispose();
        wingBodyGeo.dispose();
        wingCorniceGeo.dispose();
        wingParaGeo.dispose();
        wingWinFrameGeo.dispose();
        wingWinGlowGeo.dispose();
        wingGlassGeo.dispose();
    }

    if (L.hasFloodlights) {
        const postGeo = makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.22 * S, 0.25 * S], [0.11 * S, 0.45 * S], [0.09 * S, 1.85 * S], [0.18 * S, 1.98 * S], [0, 1.98 * S]
        ], lodSeg(10, 8));
        const globeGeo = new THREE.SphereGeometry(L.rGlobe, 10, 8);
        for (let li = 0; li < cheekWalls.length; li++) {
            const cwCap = cheekWalls[li];
            const tag = li === 0 ? 'r' : 'l';
            for (const [zIdx, zRatio] of [[1, 0.52], [2, -0.52]]) {
                const post = makeMesh(`bank_cheek_lamp_post_${tag}_${zIdx}`, postGeo, matBronze);
                placeOnPlinth(post, cwCap, { xRatio: 0, zRatio, margin: 0.12 * S, embed: 0.03 * S });
                mainHallGroup.add(post);
                const globe = makeMesh(`bank_cheek_lamp_globe_${tag}_${zIdx}`, globeGeo, matGlow, false);
                globe.position.set(post.position.x, post.position.y + 2.12 * S, post.position.z);
                mainHallGroup.add(globe);
            }
        }
        postGeo.dispose();
        globeGeo.dispose();

        const uplightGeo = makeRoundedBox(0.42 * S, 0.28 * S, 0.42 * S, 0.05 * S, 1, 2.5);
        const lensGeo = makeRoundedBox(0.30 * S, 0.08 * S, 0.30 * S, 0.02 * S, 1, 2.5);
        for (const [ui, ux] of [[1, -5.1], [2, -2.8], [3, 2.8], [4, 5.1]]) {
            const box = makeMesh(`bank_portico_uplight_${ui}`, uplightGeo, matBronze);
            box.position.set(ux * S, L.podiumH + 0.12 * S, porticoFrontZ - 0.18 * S);
            const lens = makeMesh(`bank_portico_uplight_lens_${ui}`, lensGeo, matGlow, false);
            lens.position.set(box.position.x, L.podiumH + 0.27 * S, box.position.z);
            mainHallGroup.add(box, lens);
        }
        uplightGeo.dispose();
        lensGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, L.podiumH, porticoFrontZ + 0.65 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, spireTopY + 0.52 * S, -0.35 * S], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('wall_mount', animGroup, [0, entabBaseY + L.entabH * 0.5, porticoFrontZ + 0.36 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(mainHallGroup, { name: 'col_bank_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(cupolaGroup, { name: 'col_bank_cupola', type: 'box', parentNode: animGroup, layer: 'architecture' });
    for (const wg of wingGroups) {
        addAutoCollider(wg.group, { name: `col_bank_wing_${wg.tag}`, type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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