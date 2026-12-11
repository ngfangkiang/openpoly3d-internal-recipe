// Asset: rts_ore_refinery | Pack: rts_base | OpenPoly3D V1.0 Recipe
// RTS base ore refinery with harvester docking ramp, rotating crusher drum, inclined conveyor,
// armored smelter hall, modular ore silos, asymmetric smokestack, and optional roof radar mast.

export const meta = {
    id: 'rts_ore_refinery',
    name: 'RTS Ore Refinery',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'industrial_refinery'],
    sceneTags: ['rts', 'refinery', 'ore', 'industrial', 'building', 'base', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terran_steel', options: ['terran_steel', 'vanguard_ochre', 'cobalt_corp'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 5.7, min: 5.0, max: 6.4, step: 0.35 },
        siloCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasRadarAndScrubber: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Terran Steel Refinery',
            values: { colorway: 'terran_steel', accentColor: '', footprintWidth: 5.7, siloCount: 2, hasRadarAndScrubber: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Outpost Mini-Smelter',
            values: { colorway: 'terran_steel', accentColor: '', footprintWidth: 5.0, siloCount: 1, hasRadarAndScrubber: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Vanguard Complex',
            values: { colorway: 'vanguard_ochre', accentColor: '', footprintWidth: 6.4, siloCount: 3, hasRadarAndScrubber: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Shift Meltdown',
            values: { colorway: 'cobalt_corp', accentColor: '#00E5FF', footprintWidth: 6.05, siloCount: 3, hasRadarAndScrubber: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Low-Profile Field Depot',
            values: { colorway: 'vanguard_ochre', accentColor: '#FF9E2C', footprintWidth: 6.05, siloCount: 1, hasRadarAndScrubber: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_ore_harvester', 'rts_power_generator', 'rts_radar_uplink', 'rts_defense_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted, makeCogPoints,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terran_steel', 'vanguard_ochre', 'cobalt_corp'], 'terran_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 5.0, 6.4, 5.7);
    const siloCount = clampInt(options.siloCount, 1, 3, 2);
    const hasRadarAndScrubber = options.hasRadarAndScrubber !== undefined ? Boolean(options.hasRadarAndScrubber) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, siloCount, hasRadarAndScrubber, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        terran_steel: {
            armor: '#6E7A88', trim: '#3D4550', concrete: '#7D828A',
            hazard: '#E5A932', steel: '#AEB9C6', glow: '#FF9E2C', ore: '#FF8C1A'
        },
        vanguard_ochre: {
            armor: '#C28A3C', trim: '#4A3F35', concrete: '#857F76',
            hazard: '#D94B38', steel: '#B4BCC4', glow: '#FFAE33', ore: '#FFB833'
        },
        cobalt_corp: {
            armor: '#3C6EA8', trim: '#2A3648', concrete: '#767E8A',
            hazard: '#E8B838', steel: '#BAC6D4', glow: '#00E5FF', ore: '#22D8FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.terran_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        siloCount,
        hasRadarAndScrubber,
        plinthW: (footprintWidth + 0.85) * S,
        plinthH: 0.28 * S,
        plinthD: 5.35 * S,
        hallW: (footprintWidth * 0.56) * S,
        hallH: 2.55 * S,
        hallD: 3.15 * S,
        hallX: -(footprintWidth * 0.17) * S,
        hallZ: -0.68 * S,
        roofH: 0.62 * S,
        bayW: 2.05 * S,
        bayD: 1.85 * S,
        bayX: (footprintWidth * 0.14) * S,
        bayZ: 1.38 * S,
        rSilo: 0.54 * S,
        siloH: 2.45 * S,
        rStack: 0.42 * S,
        stackH: 4.55 * S,
        rDrum: 0.22 * S,
        rDish: 0.52 * S,
        rPipe: 0.105 * S,
        rBollard: 0.085 * S,
        wallTaper: roleProfile.wallTaper || 0.93
    });

    const matConcrete = makeMat('mat_ref_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matArmor = makeMat('mat_ref_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.52, metalness: 0.18, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_ref_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.28
    });
    const matSteel = makeMat('mat_ref_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matHazard = makeMat('mat_ref_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.48, metalness: 0.08
    });
    const matRubber = makeMat('mat_ref_rubber', 'secondary_trim', {
        color: '#2B3038', roughness: 0.82, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_ref_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.18, transparent: true, opacity: 0.56, depthWrite: false
    });
    const matGlow = makeMat('mat_ref_ore_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terran_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ref_armor) matByName.mat_ref_armor.color.set(p.armor);
        if (matByName.mat_ref_trim) matByName.mat_ref_trim.color.set(p.trim);
        if (matByName.mat_ref_concrete) matByName.mat_ref_concrete.color.set(p.concrete);
        if (matByName.mat_ref_hazard) matByName.mat_ref_hazard.color.set(p.hazard);
        if (matByName.mat_ref_steel) matByName.mat_ref_steel.color.set(p.steel);
        if (matByName.mat_ref_ore_glow) {
            matByName.mat_ref_ore_glow.color.set(g);
            setDayEmissive(matByName.mat_ref_ore_glow, g, 0.35);
            setNightEmissive(matByName.mat_ref_ore_glow, g, 1.55);
        }
    });

    // 1. Foundation Plinth & Harvester Docking Ramp
    const plinth = markNamedPart(makeMesh(
        'refinery_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.35),
        matConcrete
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const deckY = L.plinthH;
    const apronPad = makeMesh(
        'harvester_dock_apron',
        makeRoundedBox(L.bayW + 0.48 * S, 0.08 * S, L.bayD + 0.32 * S, 0.03 * S, 2, 2.45),
        matTrim
    );
    apronPad.position.set(L.bayX, deckY + 0.02 * S, L.bayZ);
    animGroup.add(apronPad);

    const rampProfile = [
        [0, 0],
        [0.86 * S, 0],
        [0.86 * S, 0.06 * S],
        [0.08 * S, L.plinthH + 0.02 * S],
        [0, L.plinthH + 0.02 * S]
    ];
    const rampGeo = makeBeveledExtrude(rampProfile, L.bayW - 0.18 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.02 * S });
    const dockRamp = markNamedPart(makeMesh('harvester_dock_ramp', rampGeo, matConcrete));
    dockRamp.position.set(L.bayX, 0.01 * S, L.plinthD * 0.5 - 0.08 * S);
    animGroup.add(dockRamp);

    const dockDecalMat = makeCanvasDecal('mat_dock_chevrons', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B313B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 22;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.fillStyle = pal.hazard;
        for (let i = 0; i < 6; i++) {
            const sx = 34 + i * 76;
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 26);
            ctx2d.lineTo(sx + 38, 26);
            ctx2d.lineTo(sx + 18, 72);
            ctx2d.lineTo(sx - 20, 72);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ORE DOCK 01', w * 0.5, h * 0.58, w * 0.84);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('HARVESTER UNLOAD', w * 0.5, h * 0.78, w * 0.82);
    }, { width: 512, height: 512, roughness: 0.55, metalness: 0.08, transparent: false });
    mountSurfaceDecal('dock_apron_markings', apronPad, dockDecalMat, [L.bayW * 0.86, L.bayD * 0.78], {
        face: '+y', surfaceOffset: 0.006 * S, parent: animGroup
    });

    const bollardGeo = makeLatheProfile([
        [0, 0], [L.rBollard * 1.25, 0], [L.rBollard * 1.25, 0.08 * S],
        [L.rBollard, 0.12 * S], [L.rBollard * 0.92, 0.44 * S], [L.rBollard * 0.72, 0.50 * S], [0, 0.50 * S]
    ], 10);
    for (const [bi, bx, bz] of [
        [1, L.bayX - L.bayW * 0.56, L.plinthD * 0.5 - 0.24 * S],
        [2, L.bayX + L.bayW * 0.56, L.plinthD * 0.5 - 0.24 * S],
        [3, L.bayX - L.bayW * 0.56, L.bayZ - L.bayD * 0.42],
        [4, L.bayX + L.bayW * 0.56, L.bayZ - L.bayD * 0.42]
    ]) {
        const clampedX = clamp(bx, -L.plinthW * 0.5 + 0.16 * S, L.plinthW * 0.5 - 0.16 * S, bx);
        const clampedZ = clamp(bz, -L.plinthD * 0.5 + 0.16 * S, L.plinthD * 0.5 - 0.16 * S, bz);
        const bol = makeMesh(`dock_bollard_${bi}`, bollardGeo, matHazard);
        bol.position.set(clampedX, deckY - 0.02 * S, clampedZ);
        animGroup.add(bol);
    }
    bollardGeo.dispose();

    // 2. Primary Armored Smelter Hall + Clerestory Monitor Roof
    const hallBaseY = deckY - 0.03 * S;
    const hallBody = markNamedPart(makeMesh(
        'smelter_main_hall',
        makeRoundedBox(L.hallW, L.hallH, L.hallD, 0.09 * S, 2, 2.35, L.wallTaper),
        matArmor
    ));
    hallBody.position.set(L.hallX, hallBaseY + L.hallH * 0.5, L.hallZ);
    animGroup.add(hallBody);

    const hallDado = makeMesh(
        'smelter_concrete_dado',
        makeRoundedBox(L.hallW + 0.14 * S, 0.54 * S, L.hallD + 0.14 * S, 0.06 * S, 2, 2.4),
        matConcrete
    );
    hallDado.position.set(L.hallX, hallBaseY + 0.27 * S, L.hallZ);
    animGroup.add(hallDado);

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.hallH + 0.08 * S, L.hallD + 0.20 * S, 0.04 * S, 2, 2.5, 0.94));
    for (const [ri, rxFrac] of [[-0.44, -0.44], [0, 0], [0.44, 0.44]].entries()) {
        const rib = makeMesh(`smelter_armor_rib_${ri + 1}`, ribGeo, matTrim);
        rib.position.set(L.hallX + rxFrac[0] * L.hallW, hallBaseY + L.hallH * 0.5 + 0.02 * S, L.hallZ);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const roofBaseY = hallBaseY + L.hallH - 0.04 * S;
    const roofCap = markNamedPart(makeMesh(
        'smelter_roof_deck',
        makeRoundedBox(L.hallW * 0.98, 0.24 * S, L.hallD * 0.98, 0.06 * S, 2, 2.4),
        matTrim
    ));
    roofCap.position.set(L.hallX, roofBaseY + 0.12 * S, L.hallZ);
    animGroup.add(roofCap);

    const monitorRoof = markNamedPart(makeMesh(
        'smelter_clerestory_monitor',
        makeRoundedBox(L.hallW * 0.72, L.roofH, L.hallD * 0.54, 0.06 * S, 2, 2.4, 0.88),
        matArmor
    ));
    monitorRoof.position.set(L.hallX, roofBaseY + 0.20 * S + L.roofH * 0.5, L.hallZ - 0.08 * S);
    animGroup.add(monitorRoof);

    const monitorVentGeo = makeRoundedBox(L.hallW * 0.58, 0.16 * S, 0.06 * S, 0.015 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const ventStrip = makeMesh(`clerestory_glow_${sgn > 0 ? 'f' : 'b'}`, monitorVentGeo, matGlow, false);
        ventStrip.position.set(L.hallX, roofBaseY + 0.20 * S + L.roofH * 0.48, L.hallZ - 0.08 * S + sgn * (L.hallD * 0.265));
        animGroup.add(ventStrip);
    }
    monitorVentGeo.dispose();

    // 3. Recessed Ore Intake Hopper, Rotating Crusher Drum & Inclined Conveyor
    const hopperX = L.bayX - 0.08 * S;
    const hopperZ = L.bayZ - L.bayD * 0.44;
    const hopperFrame = markNamedPart(makeMesh(
        'ore_intake_hopper',
        makeRecessedPanel(1.38 * S, 1.05 * S, 0.92 * S, 0.12 * S, 0.34 * S, 0.025 * S, { upAxis: '+y' }),
        matTrim
    ));
    hopperFrame.position.set(hopperX, deckY + 0.52 * S, hopperZ);
    animGroup.add(hopperFrame);

    const hopperTrim = makeMesh(
        'ore_hopper_hazard_lip',
        makeRoundedBox(1.48 * S, 0.12 * S, 1.02 * S, 0.03 * S, 2, 2.5),
        matHazard
    );
    hopperTrim.position.set(hopperX, deckY + 1.02 * S, hopperZ);
    animGroup.add(hopperTrim);

    const crusherDrumPivot = mountPivotAtLocal('crusher_drum_pivot', animGroup, [hopperX, deckY + 0.84 * S, hopperZ], {
        role: 'rotor',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'x' }
    });
    const drumCore = markNamedPart(makeMesh(
        'crusher_drum_axle',
        makeLatheProfile([
            [0, -0.54 * S], [L.rDrum * 0.72, -0.54 * S], [L.rDrum * 0.72, 0.54 * S], [0, 0.54 * S]
        ], 12),
        matSteel
    ));
    drumCore.rotation.z = -Math.PI * 0.5;
    crusherDrumPivot.add(drumCore);

    const cogPts = makeCogPoints(10, L.rDrum, L.rDrum * 0.68, 0.46);
    const cogGeo = makeBeveledExtrude(cogPts, 0.12 * S, 0.015 * S, { axis: 'x', cornerRadius: 0.01 * S });
    for (const [ci, cx] of [-0.34 * S, 0, 0.34 * S].entries()) {
        const gear = makeMesh(`crusher_gear_${ci + 1}`, cogGeo, matTrim);
        gear.position.set(cx, 0, 0);
        gear.rotation.x = ci * 0.28;
        crusherDrumPivot.add(gear);
    }
    cogGeo.dispose();

    const oreGeo = makeFaceted(makeSmoothBlob(0.16 * S, { wSeg: 8, hSeg: 6, amp: 0.22, scaleX: 1.2, scaleY: 0.85, scaleZ: 1.0, seed: 17 }));
    for (let oi = 0; oi < 5; oi++) {
        const ox = hopperX + (oi - 2) * 0.22 * S;
        const oz = hopperZ + (rand() - 0.5) * 0.28 * S;
        const ore = makeMesh(`raw_ore_chunk_${oi + 1}`, oreGeo, matGlow);
        ore.position.set(ox, deckY + 0.94 * S + (oi % 2) * 0.06 * S, oz);
        ore.rotation.set(rand() * 0.8, rand() * 3.1, rand() * 0.8);
        animGroup.add(ore);
    }

    const convStart = [hopperX - 0.52 * S, deckY + 0.86 * S, hopperZ - 0.14 * S];
    const convEnd = [L.hallX + L.hallW * 0.36, deckY + 1.88 * S, L.hallZ + L.hallD * 0.22];
    const convMid = [
        (convStart[0] + convEnd[0]) * 0.5,
        (convStart[1] + convEnd[1]) * 0.5,
        (convStart[2] + convEnd[2]) * 0.5
    ];
    const convDx = convEnd[0] - convStart[0];
    const convDy = convEnd[1] - convStart[1];
    const convDz = convEnd[2] - convStart[2];
    const convLen = Math.hypot(convDx, convDy, convDz);
    const convYaw = Math.atan2(convDx, convDz);
    const convPitch = -Math.atan2(convDy, Math.hypot(convDx, convDz));

    const convGroup = makeMesh(
        'ore_conveyor_trough',
        makeRoundedBox(0.68 * S, 0.20 * S, convLen + 0.18 * S, 0.03 * S, 2, 2.5),
        matTrim
    );
    convGroup.position.set(convMid[0], convMid[1], convMid[2]);
    convGroup.rotation.order = 'YXZ';
    convGroup.rotation.set(convPitch, convYaw, 0);
    markNamedPart(convGroup);
    animGroup.add(convGroup);

    const convBelt = makeMesh(
        'ore_conveyor_belt',
        makeRoundedBox(0.50 * S, 0.08 * S, convLen + 0.04 * S, 0.02 * S, 1, 2.6),
        matRubber
    );
    convBelt.position.set(convMid[0], convMid[1] + 0.10 * S, convMid[2]);
    convBelt.rotation.order = 'YXZ';
    convBelt.rotation.set(convPitch, convYaw, 0);
    animGroup.add(convBelt);

    for (let bi = 1; bi <= 3; bi++) {
        const t = bi / 4;
        const bx = convStart[0] + convDx * t;
        const by = convStart[1] + convDy * t + 0.19 * S;
        const bz = convStart[2] + convDz * t;
        const nugget = makeMesh(`conveyor_ore_${bi}`, oreGeo, matGlow);
        nugget.position.set(bx, by, bz);
        nugget.scale.setScalar(0.82);
        nugget.rotation.set(0.4 * bi, 1.1 * bi, 0.3 * bi);
        animGroup.add(nugget);
    }
    oreGeo.dispose();

    makeStrutBetween('conveyor_support_l', [convMid[0] - 0.24 * S, deckY - 0.02 * S, convMid[2] + 0.18 * S], [convMid[0] - 0.22 * S, convMid[1] - 0.04 * S, convMid[2]], 0.06 * S, matSteel, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('conveyor_support_r', [convMid[0] + 0.24 * S, deckY - 0.02 * S, convMid[2] - 0.18 * S], [convMid[0] + 0.22 * S, convMid[1] - 0.04 * S, convMid[2]], 0.06 * S, matSteel, { parent: animGroup, embed: 0.03 * S });

    // 4. Modular Pressurized Ore Silos + Overhead Transfer Pipes (siloCount: 1..3)
    const siloGeo = makeLatheProfile([
        [0, 0], [L.rSilo * 1.08, 0], [L.rSilo * 1.08, 0.18 * S],
        [L.rSilo, 0.24 * S], [L.rSilo, L.siloH - 0.34 * S],
        [L.rSilo * 0.86, L.siloH - 0.12 * S], [L.rSilo * 0.42, L.siloH], [0, L.siloH]
    ], 16);
    const hoopGeo = makeLatheProfile([
        [0, -0.05 * S], [L.rSilo + 0.045 * S, -0.05 * S],
        [L.rSilo + 0.045 * S, 0.05 * S], [0, 0.05 * S]
    ], 16);
    const gaugeGeo = makeRoundedBox(0.14 * S, 1.18 * S, 0.08 * S, 0.02 * S, 1, 2.5);

    const siloBaseX = Math.min(L.plinthW * 0.5 - L.rSilo - 0.22 * S, L.hallX + L.hallW * 0.5 + L.rSilo + 0.38 * S);
    const siloSpacingZ = 1.24 * S;
    const siloStartZ = L.hallZ - ((siloCount - 1) * siloSpacingZ) * 0.5;
    const siloNodes = [];

    for (let si = 0; si < siloCount; si++) {
        const sz = clamp(siloStartZ + si * siloSpacingZ, -L.plinthD * 0.5 + L.rSilo + 0.18 * S, L.plinthD * 0.5 - L.rSilo - 0.18 * S, L.hallZ);
        const silo = makeMesh(`ore_storage_silo_${si + 1}`, siloGeo, matSteel);
        silo.position.set(siloBaseX, deckY - 0.02 * S, sz);
        if (si === 0) markNamedPart(silo);
        animGroup.add(silo);
        siloNodes.push(silo);

        for (const hy of [0.68 * S, 1.38 * S, 1.98 * S]) {
            const hoop = makeMesh(`silo_${si + 1}_hoop_${Math.round(hy * 10)}`, hoopGeo, matTrim);
            hoop.position.set(siloBaseX, deckY + hy, sz);
            animGroup.add(hoop);
        }

        const gauge = makeMesh(`silo_${si + 1}_level_gauge`, gaugeGeo, matGlow, false);
        gauge.position.set(siloBaseX + L.rSilo + 0.01 * S, deckY + 1.22 * S, sz);
        animGroup.add(gauge);

        const pipePts = [
            [L.hallX + L.hallW * 0.44, deckY + 1.92 * S, sz],
            [(L.hallX + L.hallW * 0.44 + siloBaseX) * 0.5, deckY + 2.38 * S, sz],
            [siloBaseX, deckY + L.siloH - 0.06 * S, sz]
        ];
        const pipe = makeMesh(`silo_transfer_pipe_${si + 1}`, makeTaperedTube(pipePts, L.rPipe, 10, 8), matTrim);
        animGroup.add(pipe);
    }
    siloGeo.dispose();
    hoopGeo.dispose();
    gaugeGeo.dispose();

    // 5. Asymmetric Tall Smelter Smokestack & Optional Secondary Scrubber
    const stackX = clamp(L.hallX - L.hallW * 0.44 - L.rStack * 0.65, -L.plinthW * 0.5 + L.rStack + 0.22 * S, L.hallX - L.hallW * 0.35, L.hallX - L.hallW * 0.48);
    const stackZ = L.hallZ - L.hallD * 0.22;
    const stackBase = makeMesh(
        'smokestack_plinth',
        makeRoundedBox(L.rStack * 2.55, 0.72 * S, L.rStack * 2.55, 0.06 * S, 2, 2.4),
        matConcrete
    );
    stackBase.position.set(stackX, deckY + 0.34 * S, stackZ);
    animGroup.add(stackBase);

    const stackGeo = makeLatheProfile([
        [0, 0], [L.rStack * 1.06, 0], [L.rStack * 0.92, L.stackH * 0.45],
        [L.rStack * 0.74, L.stackH * 0.88], [L.rStack * 0.88, L.stackH * 0.94],
        [L.rStack * 0.82, L.stackH], [0, L.stackH]
    ], 14);
    const smokestack = markNamedPart(makeMesh('smelter_smokestack', stackGeo, matTrim));
    smokestack.position.set(stackX, deckY + 0.64 * S, stackZ);
    animGroup.add(smokestack);

    const stackBand = makeMesh(
        'smokestack_hazard_band',
        makeLatheProfile([
            [0, -0.18 * S], [L.rStack * 0.84, -0.18 * S], [L.rStack * 0.82, 0.18 * S], [0, 0.18 * S]
        ], 14),
        matHazard
    );
    stackBand.position.set(stackX, deckY + 0.64 * S + L.stackH * 0.76, stackZ);
    animGroup.add(stackBand);

    const stackCore = makeMesh(
        'smokestack_vent_glow',
        makeLatheProfile([[0, 0], [L.rStack * 0.62, 0], [L.rStack * 0.62, 0.10 * S], [0, 0.10 * S]], 12),
        matGlow,
        false
    );
    stackCore.position.set(stackX, deckY + 0.64 * S + L.stackH - 0.06 * S, stackZ);
    animGroup.add(stackCore);

    makeStrutBetween('smokestack_brace_top', [stackX + L.rStack * 0.72, deckY + 2.55 * S, stackZ], [L.hallX - L.hallW * 0.44, deckY + 2.35 * S, stackZ], 0.08 * S, matSteel, { parent: animGroup, embed: 0.04 * S });
    makeStrutBetween('smokestack_duct_bot', [stackX + L.rStack * 0.82, deckY + 1.35 * S, stackZ], [L.hallX - L.hallW * 0.44, deckY + 1.35 * S, stackZ], 0.16 * S, matTrim, { parent: animGroup, embed: 0.06 * S });

    // 6. Control Booth, Faction Signage & Rear Maintenance Details (Back-3/4 Polish)
    const boothX = L.hallX - L.hallW * 0.18;
    const boothZ = L.hallZ + L.hallD * 0.5 + 0.48 * S;
    const boothBody = markNamedPart(makeMesh(
        'refinery_control_booth',
        makeRoundedBox(1.58 * S, 1.72 * S, 1.18 * S, 0.07 * S, 2, 2.4, 0.94),
        matArmor
    ));
    boothBody.position.set(boothX, deckY + 0.84 * S, boothZ);
    animGroup.add(boothBody);

    const boothWindowFrame = makeMesh(
        'control_booth_viewport',
        makeRecessedPanel(1.18 * S, 0.54 * S, 0.20 * S, 0.09 * S, 0.12 * S, 0.02 * S),
        matTrim
    );
    boothWindowFrame.position.set(boothX, deckY + 1.26 * S, boothZ + 0.56 * S);
    animGroup.add(boothWindowFrame);

    const boothGlass = makeMesh(
        'control_booth_glass',
        makeRoundedBox(0.98 * S, 0.36 * S, 0.05 * S, 0.01 * S, 1, 2.6),
        matGlass,
        false
    );
    boothGlass.position.set(boothX, deckY + 1.26 * S, boothZ + 0.59 * S);
    animGroup.add(boothGlass);

    const boothConsole = makeMesh(
        'control_booth_hud_glow',
        makeRoundedBox(0.86 * S, 0.14 * S, 0.04 * S, 0.01 * S, 1, 2.6),
        matGlow,
        false
    );
    boothConsole.position.set(boothX, deckY + 1.16 * S, boothZ + 0.53 * S);
    animGroup.add(boothConsole);

    const factionDecalMat = makeCanvasDecal('mat_rts_faction_badge', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', {
            bgColor: pal.trim, primaryColor: pal.hazard, accentColor: glowHex
        });
        ctx2d.fillStyle = '#F0F5FA';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('REF-04', w * 0.5, h * 0.86, w * 0.82);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22 });
    mountSurfaceDecal('control_booth_emblem', boothBody, factionDecalMat, [0.76 * S, 0.56 * S], {
        face: '+z', offsetUV: [0, -0.34 * S], surfaceOffset: 0.012 * S, parent: animGroup
    });

    // Rear heat-exchanger radiators & service door (back_34 detail)
    const rearDoor = makeMesh(
        'refinery_rear_service_door',
        makeRecessedPanel(0.92 * S, 1.48 * S, 0.24 * S, 0.09 * S, 0.18 * S, 0.02 * S, { upAxis: '-z' }),
        matTrim
    );
    rearDoor.position.set(L.hallX + 0.52 * S, deckY + 0.74 * S, L.hallZ - L.hallD * 0.5 - 0.04 * S);
    animGroup.add(rearDoor);

    const radiatorBox = makeMesh(
        'rear_heat_exchanger',
        makeRecessedPanel(1.24 * S, 1.18 * S, 0.28 * S, 0.10 * S, 0.14 * S, 0.02 * S, { upAxis: '-z' }),
        matSteel
    );
    radiatorBox.position.set(L.hallX - 0.62 * S, deckY + 1.24 * S, L.hallZ - L.hallD * 0.5 - 0.06 * S);
    animGroup.add(radiatorBox);

    const finGeo = makeRoundedBox(1.02 * S, 0.055 * S, 0.10 * S, 0.01 * S, 1, 2.5);
    for (let fi = 0; fi < 5; fi++) {
        const fin = makeMesh(`rear_radiator_fin_${fi + 1}`, finGeo, matTrim);
        fin.position.set(L.hallX - 0.62 * S, deckY + 0.84 * S + fi * 0.20 * S, L.hallZ - L.hallD * 0.5 - 0.12 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // 7. Optional Communications Radar Mast & Exhaust Scrubber (hasRadarAndScrubber)
    if (hasRadarAndScrubber) {
        const mastX = L.hallX + L.hallW * 0.18;
        const mastZ = L.hallZ - 0.08 * S;
        const mastBaseY = roofBaseY + 0.20 * S + L.roofH - 0.02 * S;
        const mastBase = makeMesh(
            'radar_mast_pedestal',
            makeLatheProfile([[0, 0], [0.26 * S, 0], [0.20 * S, 0.42 * S], [0.14 * S, 0.68 * S], [0, 0.68 * S]], 12),
            matTrim
        );
        mastBase.position.set(mastX, mastBaseY, mastZ);
        animGroup.add(mastBase);

        const radarPivot = mountPivotAtLocal('radar_dish_pivot', animGroup, [mastX, mastBaseY + 0.72 * S, mastZ], {
            role: 'rotor',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y' }
        });
        const radarYoke = makeMesh('radar_yoke', makeRoundedBox(0.24 * S, 0.28 * S, 0.22 * S, 0.04 * S, 2, 2.5), matSteel);
        radarYoke.position.set(0, 0.12 * S, 0);
        radarPivot.add(radarYoke);

        const dishGeo = makeLatheProfile([
            [0, 0], [L.rDish * 0.45, 0.05 * S], [L.rDish * 0.85, 0.16 * S],
            [L.rDish, 0.24 * S], [L.rDish * 0.94, 0.28 * S], [L.rDish * 0.42, 0.12 * S], [0, 0.06 * S]
        ], 16);
        const dishMesh = markNamedPart(makeMesh('radar_dish_bowl', dishGeo, matArmor));
        dishMesh.position.set(0, 0.34 * S, 0.08 * S);
        dishMesh.rotation.x = Math.PI * 0.34;
        radarPivot.add(dishMesh);

        const feedHorn = makeMesh('radar_feed_horn', makeLatheProfile([[0, 0], [0.06 * S, 0], [0.04 * S, 0.28 * S], [0, 0.32 * S]], 8), matGlow, false);
        feedHorn.position.set(0, 0.38 * S, 0.22 * S);
        feedHorn.rotation.x = Math.PI * 0.34;
        radarPivot.add(feedHorn);

        // Secondary scrubber drum next to main smokestack
        const scrubZ = stackZ + 0.92 * S;
        const scrubber = markNamedPart(makeMesh(
            'secondary_exhaust_scrubber',
            makeLatheProfile([
                [0, 0], [0.34 * S, 0], [0.34 * S, 1.85 * S], [0.24 * S, 2.15 * S], [0.16 * S, 2.65 * S], [0, 2.65 * S]
            ], 12),
            matSteel
        ));
        scrubber.position.set(stackX, deckY - 0.02 * S, scrubZ);
        animGroup.add(scrubber);
        makeStrutBetween('scrubber_bridge', [stackX, deckY + 1.55 * S, scrubZ], [stackX, deckY + 1.55 * S, stackZ], 0.10 * S, matTrim, { parent: animGroup, embed: 0.04 * S });
    }

    // 8. Standard Building Sockets (Bounded-Autonomy Protocol: 4 Entity Sockets)
    addSocket('front_entry', animGroup, [L.bayX, deckY + 0.06 * S, L.plinthD * 0.5 + 0.45 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [L.hallX - L.hallW * 0.18, roofBaseY + 0.20 * S + L.roofH, L.hallZ - 0.08 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('vfx_exhaust', animGroup, [stackX, deckY + 0.64 * S + L.stackH + 0.05 * S, stackZ], [0, 0, 0], {
        accepts: ['vfx_thruster', 'vfx_status']
    });
    addSocket('port_a', animGroup, [siloBaseX + L.rSilo + 0.08 * S, deckY + 0.52 * S, L.hallZ], [0, Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });

    // 9. Analytical Physics Colliders (4 Boxes, Architecture Layer)
    addAutoCollider(plinth, { name: 'col_refinery_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([hallBody, monitorRoof, boothBody], { name: 'col_refinery_hall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(siloNodes, { name: 'col_refinery_silos', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([stackBase, smokestack], { name: 'col_refinery_stack', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}