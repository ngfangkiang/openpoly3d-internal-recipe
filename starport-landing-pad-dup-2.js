// Asset: starport_landing_pad | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | 24-34m Asymmetric Orbital Launchpad
// Features: Octagonal Deck, 512px Pad Target Decal, Modular Gantry Tower, Cryo-Fuel Depot & Night Beacons

export const meta = {
    id: 'starport_landing_pad',
    name: 'Starport Orbital Landing Pad',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 11.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'landing_pad'],
    sceneTags: ['starport', 'landing_pad', 'launchpad', 'spaceport', 'gantry', 'scifi', 'landmark'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'industrial_slate', 'mars_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.15, step: 0.05 },
        tierSegments: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.08, step: 0.02 }
    },
    presets: {
        default_hero: {
            label: 'Orbital White Starport',
            values: { colorway: 'orbital_white', accentColor: '', spireRatio: 1.0, tierSegments: 3, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Outpost Shuttle Pad',
            values: { colorway: 'mars_ochre', accentColor: '', spireRatio: 0.88, tierSegments: 2, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Heavy Interstellar Pad',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', spireRatio: 1.12, tierSegments: 4, hasFloodlights: true, nightMode: false, scale: 1.06 }
        },
        night_or_state: {
            label: 'Night Approach Beacon',
            values: { colorway: 'industrial_slate', accentColor: '#00E5FF', spireRatio: 1.05, tierSegments: 3, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Deep-Space Slate Gantry',
            values: { colorway: 'industrial_slate', accentColor: '#FF9E2C', spireRatio: 0.95, tierSegments: 4, hasFloodlights: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orbital_cargo_shuttle', 'starport_fuel_tanker', 'spaceport_control_beacon', 'scifi_cargo_crate_stack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'industrial_slate', 'mars_ochre'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.88, 1.15, 1.0);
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
        orbital_white: {
            concrete: '#767E8A',
            hull: '#E4E9F0',
            steel: '#B2BECB',
            dark: '#38404B',
            hazard: '#E5A93B',
            glass: '#6AC4E8',
            glow: '#00E5FF'
        },
        industrial_slate: {
            concrete: '#5C6470',
            hull: '#4B5565',
            steel: '#9AA7B6',
            dark: '#272D36',
            hazard: '#E88B2E',
            glass: '#5AB2D6',
            glow: '#FF9E2C'
        },
        mars_ochre: {
            concrete: '#8D7764',
            hull: '#C97B4B',
            steel: '#A8B0B8',
            dark: '#3F3530',
            hazard: '#E8B84B',
            glass: '#76C9D8',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smoothVal = roleProfile.smoothness || 2.45;
    const shaftBaseH = (16.8 + (tierSegments - 2) * 1.45) * S * spireRatio;
    const spireH = 5.4 * S * spireRatio;

    const L = strictLayout({
        S,
        tierSegments,
        hasFloodlights: hasFloodlights ? 1 : 0,
        rSub: 9.8 * S,
        subH: 1.15 * S,
        rDeck: 8.3 * S,
        deckH: 1.05 * S,
        deckTopY: 2.20 * S,
        rRing: 6.2 * S,
        ringH: 0.14 * S,
        towerX: -7.65 * S,
        towerZ: -1.65 * S,
        towerPlinthW: 4.5 * S,
        towerPlinthH: 3.35 * S,
        towerPlinthD: 4.9 * S,
        towerW: 3.15 * S,
        towerD: 3.35 * S,
        shaftH: shaftBaseH,
        spireH,
        podY: 11.4 * S * spireRatio,
        podW: 4.6 * S,
        podH: 3.15 * S,
        podD: 4.35 * S,
        fuelX: 7.55 * S,
        fuelZ: -3.2 * S,
        fuelPlinthW: 3.9 * S,
        fuelPlinthH: 1.55 * S,
        fuelPlinthD: 5.8 * S,
        rTank: 1.32 * S,
        tankH: 4.4 * S,
        rampW: 4.9 * S,
        rampZStart: 8.0 * S,
        rampZEnd: 11.6 * S,
        deflectorZ: -8.05 * S,
        deflectorW: 7.4 * S,
        deflectorH: 3.4 * S
    });

    const matConcrete = makeMat('mat_sp_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matHull = makeMat('mat_sp_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_sp_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matDark = makeMat('mat_sp_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.68, metalness: 0.28, microKind: 'panel_lines'
    });
    const matHazard = makeMat('mat_sp_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.48, metalness: 0.12
    });
    const matGlass = makeMat('mat_sp_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_sp_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sp_concrete) matByName.mat_sp_concrete.color.set(p.concrete);
        if (matByName.mat_sp_hull) matByName.mat_sp_hull.color.set(p.hull);
        if (matByName.mat_sp_steel) matByName.mat_sp_steel.color.set(p.steel);
        if (matByName.mat_sp_dark) matByName.mat_sp_dark.color.set(p.dark);
        if (matByName.mat_sp_hazard) matByName.mat_sp_hazard.color.set(p.hazard);
        if (matByName.mat_sp_glass) matByName.mat_sp_glass.color.set(p.glass);
        if (matByName.mat_sp_beacon) {
            matByName.mat_sp_beacon.color.set(g);
            setDayEmissive(matByName.mat_sp_beacon, g, 0.35);
            setNightEmissive(matByName.mat_sp_beacon, g, 1.65);
        }
    });

    const makeOctagonPts = (radius) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const ang = (i + 0.5) * (Math.PI / 4);
            pts.push([Math.cos(ang) * radius, Math.sin(ang) * radius]);
        }
        return pts;
    };

    const subGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rSub), L.subH, 0.14 * S, { axis: 'y', bevelSegments: 2 }));
    const padSub = markNamedPart(makeMesh('starport_sub_foundation', subGeo, matDark));
    padSub.position.set(0, L.subH * 0.5, 0);
    animGroup.add(padSub);
    subGeo.dispose();

    const deckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rDeck), L.deckH, 0.12 * S, { axis: 'y', bevelSegments: 2 }));
    const padDeck = markNamedPart(makeMesh('starport_landing_deck', deckGeo, matConcrete));
    padDeck.position.set(0, L.subH + L.deckH * 0.5 - 0.03 * S, 0);
    animGroup.add(padDeck);
    deckGeo.dispose();

    const ringProfile = [
        [0, 0],
        [L.rRing, 0],
        [L.rRing, L.ringH * 0.65],
        [L.rRing - 0.16 * S, L.ringH],
        [0, L.ringH]
    ];
    const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile(ringProfile, 24));
    const padApron = markNamedPart(makeMesh('starport_touchdown_apron', ringGeo, matDark));
    padApron.position.set(0, L.deckTopY - 0.03 * S, 0);
    animGroup.add(padApron);
    ringGeo.dispose();

    const matPadTarget = makeCanvasDecal('mat_sp_pad_target', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#252B34';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.49, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 22;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.setLineDash([28, 18]);
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.35, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.setLineDash([]);

        ctx2d.fillStyle = '#EAEFF5';
        ctx2d.fillRect(cx - 88, cy - 110, 34, 220);
        ctx2d.fillRect(cx + 54, cy - 110, 34, 220);
        ctx2d.fillRect(cx - 88, cy - 18, 176, 36);

        ctx2d.fillStyle = pal.hazard;
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SP-01', cx, cy + 165, 220);
    }, {
        width: 512, height: 512, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });
    mountSurfaceDecal('starport_pad_target_decal', padApron, matPadTarget, [L.rRing * 1.78, L.rRing * 1.78], {
        face: '+y', shape: 'circle', surfaceOffset: 0.020 * S, parent: animGroup
    });

    const ventGeo = makeRecessedPanel(2.4 * S, 0.24 * S, 2.4 * S, 0.24 * S, 0.14 * S, 0.04 * S, { upAxis: '+y' });
    for (const sx of [-1, 1]) {
        const vent = makeMesh(`starport_exhaust_grate_${sx > 0 ? 'l' : 'r'}`, ventGeo, matSteel);
        vent.position.set(sx * 4.7 * S, L.deckTopY - 0.08 * S, 4.7 * S);
        animGroup.add(vent);
    }
    ventGeo.dispose();

    const rampLen = L.rampZEnd - L.rampZStart;
    const rampPitch = Math.atan2(L.deckTopY - 0.18 * S, rampLen);
    const rampHyp = Math.hypot(rampLen, L.deckTopY - 0.18 * S);
    const rampSlab = markNamedPart(makeMesh('starport_entry_ramp', makeRoundedBox(L.rampW, 0.36 * S, rampHyp + 0.55 * S, 0.08 * S, 2, smoothVal), matConcrete));
    rampSlab.position.set(0, (L.deckTopY - 0.18 * S) * 0.5 + 0.04 * S, (L.rampZStart + L.rampZEnd) * 0.5);
    rampSlab.rotation.x = rampPitch;
    animGroup.add(rampSlab);

    const curbGeo = makeRoundedBox(0.38 * S, 0.56 * S, rampHyp + 0.35 * S, 0.06 * S, 1, smoothVal);
    for (const sx of [-1, 1]) {
        const curb = makeMesh(`starport_ramp_curb_${sx > 0 ? 'l' : 'r'}`, curbGeo, matHazard);
        curb.position.set(sx * (L.rampW * 0.5 + 0.16 * S), (L.deckTopY - 0.18 * S) * 0.5 + 0.24 * S, (L.rampZStart + L.rampZEnd) * 0.5);
        curb.rotation.x = rampPitch;
        animGroup.add(curb);
    }
    curbGeo.dispose();

    const vestibule = markNamedPart(makeMesh('starport_entry_vestibule', makeRecessedPanel(3.4 * S, 1.65 * S, 0.65 * S, 0.32 * S, 0.38 * S, 0.05 * S), matHull));
    vestibule.position.set(-4.35 * S, L.subH + 0.85 * S, L.rDeck * 0.90 + 0.06 * S);
    animGroup.add(vestibule);

    const deflPlate = markNamedPart(makeMesh('starport_blast_deflector', bakeConvexEdgeHighlight(makeRoundedBox(L.deflectorW, L.deflectorH, 0.48 * S, 0.09 * S, 2, smoothVal)), matDark));
    deflPlate.position.set(0, L.deckTopY + L.deflectorH * 0.42, L.deflectorZ);
    deflPlate.rotation.x = 0.46;
    animGroup.add(deflPlate);

    const deflTrim = makeMesh('starport_deflector_cap', makeRoundedBox(L.deflectorW + 0.24 * S, 0.30 * S, 0.58 * S, 0.06 * S, 1, smoothVal), matHazard);
    deflTrim.position.set(0, L.deckTopY + L.deflectorH * 0.84, L.deflectorZ - 0.72 * S);
    deflTrim.rotation.x = 0.46;
    animGroup.add(deflTrim);

    for (let bi = 0; bi < 4; bi++) {
        const bx = (-2.7 + bi * 1.8) * S;
        makeStrutBetween(
            `starport_deflector_buttress_${bi + 1}`,
            [bx, L.subH * 0.75, L.deflectorZ - 1.35 * S],
            [bx, L.deckTopY + L.deflectorH * 0.68, L.deflectorZ - 0.55 * S],
            [0.20 * S, 0.16 * S],
            matSteel,
            { embed: 0.08 * S, radialSeg: 6, parent: animGroup }
        );
    }

    const towerPlinth = markNamedPart(makeMesh('gantry_tower_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.towerPlinthW, L.towerPlinthH, L.towerPlinthD, 0.14 * S, 2, smoothVal, 0.92)), matDark));
    towerPlinth.position.set(L.towerX, L.towerPlinthH * 0.5, L.towerZ);
    animGroup.add(towerPlinth);

    const towerCollar = makeMesh('gantry_plinth_collar', makeRoundedBox(L.towerPlinthW + 0.34 * S, 0.36 * S, L.towerPlinthD + 0.34 * S, 0.08 * S, 1, smoothVal), matHazard);
    towerCollar.position.set(L.towerX, L.towerPlinthH - 0.14 * S, L.towerZ);
    animGroup.add(towerCollar);

    const coreShaft = markNamedPart(makeMesh('gantry_elevator_core', makeRoundedBox(L.towerW * 0.56, L.shaftH, L.towerD * 0.56, 0.10 * S, 2, smoothVal), matHull));
    coreShaft.position.set(L.towerX, L.towerPlinthH + L.shaftH * 0.5 - 0.05 * S, L.towerZ);
    animGroup.add(coreShaft);

    const bayH = L.shaftH / L.tierSegments;
    const colGeo = makeRoundedBox(0.38 * S, L.shaftH + 0.35 * S, 0.38 * S, 0.06 * S, 1, smoothVal);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const col = makeMesh(`gantry_column_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, colGeo, matSteel);
            col.position.set(L.towerX + sx * (L.towerW * 0.48), L.towerPlinthH + L.shaftH * 0.5 - 0.05 * S, L.towerZ + sz * (L.towerD * 0.48));
            animGroup.add(col);
        }
    }
    colGeo.dispose();

    const deckPlatGeo = makeRoundedBox(L.towerW + 0.52 * S, 0.32 * S, L.towerD + 0.52 * S, 0.06 * S, 1, smoothVal);
    for (let ti = 0; ti < L.tierSegments; ti++) {
        const y0 = L.towerPlinthH + ti * bayH;
        const y1 = y0 + bayH;
        const plat = makeMesh(`gantry_tier_platform_${ti + 1}`, deckPlatGeo, matDark);
        plat.position.set(L.towerX, y1, L.towerZ);
        animGroup.add(plat);

        const xL = L.towerX + L.towerW * 0.48;
        const xR = L.towerX - L.towerW * 0.48;
        const zF = L.towerZ + L.towerD * 0.48;
        const zB = L.towerZ - L.towerD * 0.48;
        makeStrutBetween(`gantry_brace_f_${ti + 1}`, [xR, y0 + 0.15 * S, zF], [xL, y1 - 0.15 * S, zF], 0.11 * S, matSteel, { embed: 0.06 * S, radialSeg: 6, parent: animGroup });
        makeStrutBetween(`gantry_brace_b_${ti + 1}`, [xL, y0 + 0.15 * S, zB], [xR, y1 - 0.15 * S, zB], 0.11 * S, matSteel, { embed: 0.06 * S, radialSeg: 6, parent: animGroup });
        makeStrutBetween(`gantry_brace_o_${ti + 1}`, [xR, y0 + 0.15 * S, zB], [xR, y1 - 0.15 * S, zF], 0.11 * S, matSteel, { embed: 0.06 * S, radialSeg: 6, parent: animGroup });
    }
    deckPlatGeo.dispose();

    const podHull = markNamedPart(makeMesh('control_tower_pod', bakeConvexEdgeHighlight(makeRoundedBox(L.podW, L.podH, L.podD, 0.18 * S, 2, smoothVal, 1.08)), matHull));
    podHull.position.set(L.towerX + 0.72 * S, L.podY, L.towerZ + 0.35 * S);
    animGroup.add(podHull);

    const podRoof = makeMesh('control_pod_roof', makeRoundedBox(L.podW + 0.48 * S, 0.36 * S, L.podD + 0.48 * S, 0.08 * S, 1, smoothVal), matDark);
    podRoof.position.set(L.towerX + 0.72 * S, L.podY + L.podH * 0.5 + 0.12 * S, L.towerZ + 0.35 * S);
    animGroup.add(podRoof);

    const podWindowF = makeMesh('control_pod_glass_f', makeRoundedBox(L.podW * 0.84, L.podH * 0.46, 0.24 * S, 0.05 * S, 1, smoothVal), matGlass, false);
    podWindowF.position.set(L.towerX + 0.72 * S, L.podY + 0.22 * S, L.towerZ + 0.35 * S + L.podD * 0.50);
    const podWindowR = makeMesh('control_pod_glass_pad', makeRoundedBox(0.24 * S, L.podH * 0.46, L.podD * 0.80, 0.05 * S, 1, smoothVal), matGlass, false);
    podWindowR.position.set(L.towerX + 0.72 * S + L.podW * 0.50, L.podY + 0.22 * S, L.towerZ + 0.35 * S);
    const podConsoleGlow = makeMesh('control_pod_console_strip', makeRoundedBox(L.podW * 0.68, 0.22 * S, L.podD * 0.68, 0.04 * S, 1, smoothVal), matGlow, false);
    podConsoleGlow.position.set(L.towerX + 0.72 * S, L.podY + 0.05 * S, L.towerZ + 0.35 * S);
    animGroup.add(podWindowF, podWindowR, podConsoleGlow);

    const matSign = makeCanvasDecal('mat_sp_tower_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('STARPORT 01', w * 0.5, h * 0.44, w - 64);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('ORBITAL LAUNCH BAY', w * 0.5, h * 0.76, w - 80);
    }, {
        width: 512, height: 192,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('starport_tower_sign_decal', podHull, matSign, [3.2 * S, 0.96 * S], {
        face: '+z', offsetUV: [0, -0.82 * S], surfaceOffset: 0.022 * S, parent: animGroup
    });

    const crownY = L.towerPlinthH + L.shaftH;
    const crownCap = markNamedPart(makeMesh('gantry_crown_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.towerW + 0.85 * S, 0.85 * S, L.towerD + 0.85 * S, 0.12 * S, 2, smoothVal)), matHull));
    crownCap.position.set(L.towerX, crownY + 0.42 * S, L.towerZ);
    animGroup.add(crownCap);

    const armY = crownY - bayH * 0.45;
    const armLen = 6.2 * S;
    const armBridge = markNamedPart(makeMesh('gantry_umbilical_arm', bakeConvexEdgeHighlight(makeRoundedBox(armLen, 0.85 * S, 1.35 * S, 0.09 * S, 2, smoothVal)), matSteel));
    armBridge.position.set(L.towerX + L.towerW * 0.42 + armLen * 0.5, armY, L.towerZ);
    animGroup.add(armBridge);

    const armClamp = makeMesh('gantry_umbilical_clamp', makeRoundedBox(0.95 * S, 1.35 * S, 1.75 * S, 0.08 * S, 1, smoothVal), matHazard);
    armClamp.position.set(L.towerX + L.towerW * 0.42 + armLen, armY, L.towerZ);
    animGroup.add(armClamp);

    for (const sz of [-1, 1]) {
        makeStrutBetween(
            `gantry_arm_cable_${sz > 0 ? 'f' : 'b'}`,
            [L.towerX + L.towerW * 0.42, crownY + 0.55 * S, L.towerZ + sz * 0.72 * S],
            [L.towerX + L.towerW * 0.42 + armLen * 0.88, armY + 0.36 * S, L.towerZ + sz * 0.55 * S],
            0.09 * S,
            matDark,
            { embed: 0.06 * S, radialSeg: 6, parent: animGroup }
        );
    }

    const rSpireBase = 0.78 * S;
    const rSpireTop = 0.18 * S;
    const spireProfile = [
        [0, 0],
        [rSpireBase, 0],
        [rSpireBase * 0.82, L.spireH * 0.35],
        [rSpireTop * 1.65, L.spireH * 0.78],
        [rSpireTop, L.spireH],
        [0, L.spireH]
    ];
    const spireGeo = bakeConvexEdgeHighlight(makeLatheProfile(spireProfile, 12));
    const spireMesh = markNamedPart(makeMesh('gantry_comms_spire', spireGeo, matSteel));
    spireMesh.position.set(L.towerX, crownY + 0.78 * S, L.towerZ);
    animGroup.add(spireMesh);
    spireGeo.dispose();

    const spireStartY = crownY + 1.15 * S;
    const spireEndY = crownY + 0.78 * S + L.spireH - 0.65 * S;
    const helixGeo = wrapRibbonOnSurface(
        (y, t) => (rSpireBase * (1 - 0.72 * t) + 0.08 * S),
        spireStartY,
        spireEndY,
        { turns: 2.0, samples: 28, thickness: 0.08 * S, width: 0.18 * S, embed: 0.02 * S }
    );
    const helixMesh = makeMesh('gantry_spire_helix', helixGeo, matHazard);
    helixMesh.position.set(L.towerX, 0, L.towerZ);
    animGroup.add(helixMesh);
    helixGeo.dispose();

    const rDish = 1.05 * S;
    const dishProfile = [
        [0, 0],
        [0.16 * S, 0],
        [rDish, 0.38 * S],
        [rDish * 0.94, 0.44 * S],
        [0.14 * S, 0.12 * S],
        [0, 0.12 * S]
    ];
    const dishGeo = makeLatheProfile(dishProfile, 14);
    const dishMesh = markNamedPart(makeMesh('gantry_radar_dish', dishGeo, matHull));
    dishMesh.position.set(L.towerX + 0.95 * S, crownY + 1.85 * S, L.towerZ + 0.85 * S);
    dishMesh.rotation.set(0.75, 0.35, -0.45);
    animGroup.add(dishMesh);
    dishGeo.dispose();

    makeStrutBetween(
        'gantry_radar_mount',
        [L.towerX + 0.25 * S, crownY + 0.75 * S, L.towerZ + 0.25 * S],
        [L.towerX + 0.92 * S, crownY + 1.78 * S, L.towerZ + 0.82 * S],
        0.13 * S,
        matDark,
        { embed: 0.08 * S, radialSeg: 6, parent: animGroup }
    );

    const rBeacon = 0.36 * S;
    const apexY = crownY + 0.78 * S + L.spireH;
    const beaconMesh = markNamedPart(makeMesh('gantry_aviation_beacon', new THREE.SphereGeometry(rBeacon, 12, 8), matGlow, false));
    beaconMesh.position.set(L.towerX, apexY + rBeacon * 0.72, L.towerZ);
    animGroup.add(beaconMesh);

    const fuelPlinth = markNamedPart(makeMesh('cryo_fuel_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.fuelPlinthW, L.fuelPlinthH, L.fuelPlinthD, 0.12 * S, 2, smoothVal)), matDark));
    fuelPlinth.position.set(L.fuelX, L.fuelPlinthH * 0.5, L.fuelZ);
    animGroup.add(fuelPlinth);

    const tankProfile = [
        [0, 0],
        [L.rTank * 0.76, 0],
        [L.rTank, L.tankH * 0.16],
        [L.rTank, L.tankH * 0.80],
        [L.rTank * 0.62, L.tankH * 0.96],
        [L.rTank * 0.24, L.tankH],
        [0, L.tankH]
    ];
    const tankGeo = bakeConvexEdgeHighlight(makeLatheProfile(tankProfile, 16));
    const bandGeo = makeRoundedBox(L.rTank * 2.16, 0.26 * S, L.rTank * 2.16, 0.08 * S, 1, smoothVal);
    for (const [ti, tzOff] of [[-1.45 * S], [1.45 * S]].map((v, idx) => [idx + 1, v[0]])) {
        const tank = markNamedPart(makeMesh(`cryo_fuel_tank_${ti}`, tankGeo, matHull));
        tank.position.set(L.fuelX, L.fuelPlinthH - 0.04 * S, L.fuelZ + tzOff);
        animGroup.add(tank);
        const band = makeMesh(`cryo_tank_band_${ti}`, bandGeo, matHazard);
        band.position.set(L.fuelX, L.fuelPlinthH + L.tankH * 0.52, L.fuelZ + tzOff);
        animGroup.add(band);
    }
    tankGeo.dispose();
    bandGeo.dispose();

    const pipePts = [
        [L.fuelX, L.fuelPlinthH + L.tankH * 0.78, L.fuelZ + 1.45 * S],
        [L.fuelX - 1.35 * S, L.fuelPlinthH + L.tankH * 0.62, L.fuelZ + 2.35 * S],
        [L.fuelX - 2.35 * S, L.deckTopY + 0.55 * S, L.fuelZ + 2.75 * S],
        [L.rDeck * 0.66, L.deckTopY - 0.08 * S, L.fuelZ + 2.75 * S]
    ];
    const pipeGeo = makeTaperedTube(pipePts, 0.24 * S, 16, 8);
    animGroup.add(markNamedPart(makeMesh('cryo_fuel_conduit', pipeGeo, matSteel)));
    pipeGeo.dispose();

    const bollardGeo = makeRoundedBox(0.46 * S, 0.78 * S, 0.46 * S, 0.07 * S, 1, smoothVal);
    const puckGeo = makeLatheProfile([[0, 0], [0.36 * S, 0], [0.28 * S, 0.16 * S], [0, 0.16 * S]], 10);
    for (let i = 0; i < 8; i++) {
        const ang = (i + 0.5) * (Math.PI / 4);
        const px = Math.cos(ang) * (L.rRing + 0.85 * S);
        const pz = Math.sin(ang) * (L.rRing + 0.85 * S);
        const puck = makeMesh(`starport_guide_puck_${i + 1}`, puckGeo, matGlow, false);
        puck.position.set(px, L.deckTopY - 0.04 * S, pz);
        animGroup.add(puck);

        const bx = Math.cos(ang) * (L.rDeck - 0.58 * S);
        const bz = Math.sin(ang) * (L.rDeck - 0.58 * S);
        if (Math.abs(bx) > 2.2 * S || bz < 4.5 * S) {
            const bol = makeMesh(`starport_tie_bollard_${i + 1}`, bollardGeo, matHazard);
            bol.position.set(bx, L.deckTopY + 0.34 * S, bz);
            animGroup.add(bol);
        }
    }
    bollardGeo.dispose();
    puckGeo.dispose();

    if (hasFloodlights) {
        const pylonGeo = makeRoundedBox(0.54 * S, 3.6 * S, 0.54 * S, 0.08 * S, 1, smoothVal, 0.76);
        const hoodGeo = makeRoundedBox(1.15 * S, 0.58 * S, 0.78 * S, 0.07 * S, 1, smoothVal);
        const lensGeo = makeRoundedBox(0.92 * S, 0.36 * S, 0.18 * S, 0.04 * S, 1, smoothVal);
        const corners = [
            [-0.78, 0.78, -0.78],
            [0.78, 0.78, 0.78],
            [-0.78, -0.78, -2.35],
            [0.78, -0.78, 2.35]
        ];
        for (const [idx, [fx, fz, yaw]] of corners.entries()) {
            const pylon = makeMesh(`starport_flood_pylon_${idx + 1}`, pylonGeo, matDark);
            placeOnPlinth(pylon, padSub, { xRatio: fx, zRatio: fz, margin: 0.55 * S, embed: 0.06 * S });
            animGroup.add(pylon);

            const hood = makeMesh(`starport_flood_hood_${idx + 1}`, hoodGeo, matSteel);
            hood.position.set(pylon.position.x, pylon.position.y + 1.88 * S, pylon.position.z);
            hood.rotation.set(0.32, yaw, 0);
            animGroup.add(hood);

            const lens = makeMesh(`starport_flood_lens_${idx + 1}`, lensGeo, matGlow, false);
            lens.position.set(pylon.position.x - Math.sin(yaw) * 0.38 * S, pylon.position.y + 1.78 * S, pylon.position.z - Math.cos(yaw) * 0.38 * S);
            lens.rotation.set(0.32, yaw, 0);
            animGroup.add(lens);
        }
        pylonGeo.dispose();
        hoodGeo.dispose();
        lensGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, 0.05 * S, L.rampZEnd + 0.45 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [L.towerX, apexY + rBeacon * 1.55, L.towerZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('vfx_emitter', animGroup, [0, L.deckTopY + L.ringH + 0.08 * S, 0], [0, 0, 0], { accepts: ['vfx_thruster', 'vfx_impact'] });
    addSocket('fuel_port_1', animGroup, [L.fuelX, L.fuelPlinthH + 1.2 * S, L.fuelZ + L.fuelPlinthD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['pipe_port'] });

    addAutoCollider([padSub, padDeck, padApron], { name: 'col_starport_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([towerPlinth, coreShaft, podHull, crownCap], { name: 'col_starport_gantry', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([fuelPlinth], { name: 'col_starport_fuel', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_starport_ramp',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.deckTopY - 0.18 * S) * 0.5, (L.rampZStart + L.rampZEnd) * 0.5],
        rot: [rampPitch, 0, 0],
        halfExtents: [L.rampW * 0.52, 0.28 * S, rampHyp * 0.52],
        layer: 'architecture'
    });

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