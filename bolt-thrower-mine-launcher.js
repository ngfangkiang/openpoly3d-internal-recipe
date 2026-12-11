// Asset: bolt_thrower_mine_launcher | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Hybrid bolt-thrower & rotary proximity-mine launcher with recoil slide, twin prods, and glowing arming core.
export const meta = {
    id: 'bolt_thrower_mine_launcher',
    name: 'Bolt Thrower Mine Launcher',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.60, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'recoil_slide', 'energy_core'],
    sceneTags: ['weapon', 'launcher', 'bolt_thrower', 'mine_launcher', 'scifi', 'industrial', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.44, min: 0.32, max: 0.58, step: 0.06 },
        drumRadius: { type: 'number', group: 'proportion', default: 0.088, min: 0.072, max: 0.106, step: 0.012 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'twin_prods', options: ['compact_shroud', 'twin_prods', 'heavy_siege'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Bolt-Mine Launcher', values: { rarity: 'epic', accentColor: '', barrelLength: 0.44, drumRadius: 0.088, attachmentStyle: 'twin_prods', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Breacher Carbine', values: { rarity: 'rare', accentColor: '', barrelLength: 0.32, drumRadius: 0.072, attachmentStyle: 'compact_shroud', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Siege Arbalest Mortar', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.58, drumRadius: 0.106, attachmentStyle: 'heavy_siege', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Plasma Night-Seeker', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.48, drumRadius: 0.092, attachmentStyle: 'twin_prods', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Demolition Heavy Rig', values: { rarity: 'legendary', accentColor: '#FF9E2C', barrelLength: 0.38, drumRadius: 0.100, attachmentStyle: 'heavy_siege', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['proximity_mine_ammo', 'heavy_bolt_quiver', 'tactical_breacher_trooper', 'ordnance_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeRecessedPanel, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.32, 0.58, 0.44);
    const drumRadius = clamp(options.drumRadius, 0.072, 0.106, 0.088);
    const attachmentStyle = pick(options.attachmentStyle, ['compact_shroud', 'twin_prods', 'heavy_siege'], 'twin_prods');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, drumRadius, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { body: '#4A5D73', frame: '#2E3440', metal: '#B4C0CE', brass: '#C89B4B', grip: '#2B2F36', mine: '#3B6E8C', glow: '#2F81F7' },
        epic: { body: '#3E4656', frame: '#252932', metal: '#B8C4D0', brass: '#D4A24C', grip: '#272A30', mine: '#C95B3B', glow: '#FF9E2C' },
        legendary: { body: '#363C48', frame: '#20242B', metal: '#D4DEE8', brass: '#E2B45A', grip: '#2D2520', mine: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const barrelStartZ = 0.21 * S;
    const barrelLenScaled = barrelLength * S;
    const barrelMaxZ = barrelStartZ + barrelLenScaled;
    const L = strictLayout({
        S,
        rGrip: 0.025 * S,
        gripH: 0.145 * S,
        stockBackZ: -0.23 * S,
        recW: 0.108 * S,
        recH: 0.118 * S,
        recL: 0.30 * S,
        recY: 0.118 * S,
        recZ: 0.075 * S,
        rDrum: drumRadius * S,
        drumL: 0.118 * S,
        drumY: 0.068 * S,
        drumZ: 0.115 * S,
        barrelStartZ,
        barrelLen: barrelLenScaled,
        barrelMaxZ,
        barrelY: 0.136 * S,
        rBarrel: 0.030 * S,
        muzzleZ: barrelMaxZ + 0.014 * S,
        foregripZ: barrelStartZ + barrelLenScaled * 0.34,
        railTopY: 0.194 * S,
        recoilStroke: 0.072 * S
    });

    const matBody = makeMat('mat_launcher_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_launcher_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82
    });
    const matMetal = makeMat('mat_launcher_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_launcher_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_launcher_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matMine = makeMat('mat_launcher_mine', 'cloth_accent', {
        color: pal.mine, roughness: 0.48, metalness: 0.12
    });
    const matGlass = makeMat('mat_launcher_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.65, depthWrite: false
    });
    const matCore = makeMat('mat_launcher_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_launcher_body) matByName.mat_launcher_body.color.set(p.body);
        if (matByName.mat_launcher_metal) matByName.mat_launcher_metal.color.set(p.metal);
        if (matByName.mat_launcher_brass) matByName.mat_launcher_brass.color.set(p.brass);
        if (matByName.mat_launcher_mine) matByName.mat_launcher_mine.color.set(p.mine);
        if (matByName.mat_launcher_core) {
            matByName.mat_launcher_core.color.set(g);
            setDayEmissive(matByName.mat_launcher_core, g, 0.38);
            setNightEmissive(matByName.mat_launcher_core, g, 1.55);
        }
    });

    const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rGrip * 2.1, L.gripH, L.rGrip * 2.5, 0.012 * S, 2, 2.5));
    const gripMesh = markNamedPart(makeMesh('launcher_pistol_grip', gripGeo, matGrip));
    gripMesh.position.set(0, -0.004 * S, -0.004 * S);
    gripMesh.rotation.x = 0.22;
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const gripCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rGrip * 2.45, 0.026 * S, L.rGrip * 2.85, 0.008 * S, 2, 2.4));
    const gripCap = makeMesh('grip_pommel_cap', gripCapGeo, matBrass);
    gripCap.position.set(0, -0.072 * S, -0.018 * S);
    gripCap.rotation.x = 0.22;
    animGroup.add(gripCap);
    gripCapGeo.dispose();

    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.012 * S, 0.068 * S], [0.095 * S, 0.068 * S], [0.095 * S, 0.002 * S],
        [0.020 * S, -0.004 * S], [0.020 * S, 0.014 * S], [0.076 * S, 0.018 * S],
        [0.076 * S, 0.052 * S], [0.012 * S, 0.052 * S]
    ], 0.024 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
    const triggerGuard = makeMesh('trigger_guard', guardGeo, matFrame);
    animGroup.add(triggerGuard);
    guardGeo.dispose();

    const trigGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.036 * S, 0.018 * S, 0.004 * S, 2, 2.3));
    const triggerMesh = makeMesh('trigger_shoe', trigGeo, matBrass);
    triggerMesh.position.set(0, 0.038 * S, 0.048 * S);
    triggerMesh.rotation.x = -0.35;
    animGroup.add(triggerMesh);
    trigGeo.dispose();

    const buttGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.stockBackZ, 0.012 * S], [L.stockBackZ + 0.048 * S, 0.018 * S],
        [L.stockBackZ + 0.058 * S, 0.156 * S], [L.stockBackZ, 0.162 * S]
    ], 0.058 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.12);
    const buttpad = markNamedPart(makeMesh('stock_buttpad', buttGeo, matGrip));
    animGroup.add(buttpad);
    buttGeo.dispose();

    makeStrutBetween('stock_strut_upper', [0, 0.132 * S, L.stockBackZ + 0.036 * S], [0, 0.132 * S, -0.055 * S], [0.016 * S, 0.018 * S], matFrame, { embed: 0.015 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('stock_strut_lower', [0, 0.045 * S, L.stockBackZ + 0.036 * S], [0, 0.088 * S, -0.055 * S], [0.013 * S, 0.015 * S], matFrame, { embed: 0.015 * S, radialSeg: 8, parent: animGroup });

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.042 * S, 0.125 * S, 0.014 * S, 2, 2.5));
    const cheekRest = makeMesh('stock_cheek_rest', cheekGeo, matBody);
    cheekRest.position.set(0, 0.156 * S, -0.145 * S);
    animGroup.add(cheekRest);
    cheekGeo.dispose();

    const frameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.86, L.recH * 0.86, L.recL * 0.96, 0.014 * S, 2, 2.4));
    const innerFrame = markNamedPart(makeMesh('receiver_inner_frame', frameGeo, matFrame));
    innerFrame.position.set(0, L.recY, L.recZ);
    animGroup.add(innerFrame);
    frameGeo.dispose();

    const hullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recH * 0.68, L.recL, 0.018 * S, 2, 2.55));
    const outerHull = markNamedPart(makeMesh('receiver_outer_hull', hullGeo, matBody));
    outerHull.position.set(0, L.recY + 0.022 * S, L.recZ);
    animGroup.add(outerHull);
    hullGeo.dispose();

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.022 * S, L.recL * 0.90, 0.006 * S, 2, 2.4));
    const topRail = makeMesh('receiver_top_rail', railGeo, matMetal);
    topRail.position.set(0, L.railTopY - 0.008 * S, L.recZ + 0.012 * S);
    animGroup.add(topRail);
    railGeo.dispose();

    const ventGeo = makeRecessedPanel(0.024 * S, 0.064 * S, 0.155 * S, 0.010 * S, 0.012 * S, 0.004 * S, { upAxis: '-x' });
    const ventBayR = markNamedPart(makeMesh('receiver_vent_bay_r', ventGeo, matMetal));
    ventBayR.position.set(-L.recW * 0.5 - 0.004 * S, L.recY + 0.022 * S, L.recZ + 0.01 * S);
    animGroup.add(ventBayR);
    ventGeo.dispose();

    const teleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.066 * S, 0.132 * S, 0.006 * S, 2, 2.4));
    const telePlateL = markNamedPart(makeMesh('receiver_telemetry_plate_l', teleGeo, matFrame));
    telePlateL.position.set(L.recW * 0.5 + 0.004 * S, L.recY + 0.022 * S, L.recZ + 0.012 * S);
    animGroup.add(telePlateL);
    teleGeo.dispose();

    const teleDecalMat = makeCanvasDecal('mat_launcher_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 44px monospace';
        ctx2d.fillText('MINE-06', 28, 86, w - 56);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('BOLT READY', 28, 138, w - 56);
        for (let i = 0; i < 6; i++) {
            ctx2d.fillStyle = i < 4 ? glowHex : '#4A5568';
            ctx2d.fillRect(28 + i * 34, 168, 24, 48);
        }
    }, { width: 256, height: 256, roughness: 0.25, metalness: 0.15, transparent: false });
    mountSurfaceDecal('receiver_telemetry_decal', telePlateL, teleDecalMat, [0.112 * S, 0.052 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const drumPivot = markNamedPart(mountPivotAtLocal('drum_pivot', animGroup, [0, L.drumY, L.drumZ], {
        role: 'ammo_drum', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const drumHubGeo = makeLatheProfile([
        [0, -L.drumL * 0.5], [L.rDrum * 0.52, -L.drumL * 0.5],
        [L.rDrum * 0.58, -L.drumL * 0.36], [L.rDrum * 0.58, L.drumL * 0.36],
        [L.rDrum * 0.52, L.drumL * 0.5], [0, L.drumL * 0.5]
    ], 16);
    const drumHub = makeMesh('drum_hub_core', drumHubGeo, matFrame);
    drumHub.rotation.x = Math.PI * 0.5;
    drumPivot.add(drumHub);
    drumHubGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, -0.010 * S], [L.rDrum * 1.04, -0.010 * S], [L.rDrum * 1.04, 0.004 * S],
        [L.rDrum * 0.96, 0.010 * S], [0, 0.010 * S]
    ], 18);
    for (const [idx, sz] of [-1, 1].entries()) {
        const flg = makeMesh(`drum_flange_${idx}`, flangeGeo, matBrass);
        flg.rotation.x = Math.PI * 0.5;
        flg.position.set(0, 0, sz * (L.drumL * 0.44));
        drumPivot.add(flg);
    }
    flangeGeo.dispose();

    const rMine = L.rDrum * 0.27;
    const mineOrbit = L.rDrum * 0.66;
    const mineGeo = makeLatheProfile([
        [0, -L.drumL * 0.42], [rMine * 0.92, -L.drumL * 0.42],
        [rMine, -L.drumL * 0.28], [rMine, L.drumL * 0.28],
        [rMine * 0.85, L.drumL * 0.44], [0, L.drumL * 0.44]
    ], 12);
    const studGeo = new THREE.SphereGeometry(rMine * 0.34, 8, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const mx = Math.cos(ang) * mineOrbit;
        const my = Math.sin(ang) * mineOrbit;
        const mineMesh = makeMesh(`mine_cell_${i}`, mineGeo, matMine);
        mineMesh.rotation.x = Math.PI * 0.5;
        mineMesh.position.set(mx, my, 0);
        drumPivot.add(mineMesh);

        const stud = makeMesh(`mine_stud_${i}`, studGeo, matCore, false);
        stud.position.set(mx, my, L.drumL * 0.46);
        drumPivot.add(stud);
    }
    mineGeo.dispose();
    studGeo.dispose();

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY + 0.036 * S, L.recZ + 0.06 * S], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));
    const sledGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.92, 0.044 * S, 0.145 * S, 0.010 * S, 2, 2.5));
    const sledMesh = makeMesh('recoil_sled_body', sledGeo, matMetal);
    recoilPivot.add(sledMesh);
    sledGeo.dispose();

    const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.026 * S, 0.008 * S, 2, 2.4));
    const chargingHandle = markNamedPart(makeMesh('recoil_charging_handle_l', handleGeo, matBrass));
    chargingHandle.position.set(L.recW * 0.62, 0.004 * S, -0.032 * S);
    recoilPivot.add(chargingHandle);
    handleGeo.dispose();

    const barrelGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 1.18, 0], [L.rBarrel * 1.18, L.barrelLen * 0.25],
        [L.rBarrel * 1.0, L.barrelLen * 0.30], [L.rBarrel * 0.96, L.barrelLen * 0.86],
        [L.rBarrel * 1.10, L.barrelLen * 0.90], [L.rBarrel * 1.10, L.barrelLen], [0, L.barrelLen]
    ], 16);
    const barrelMesh = markNamedPart(makeMesh('barrel_main_tube', barrelGeo, matMetal));
    barrelMesh.rotation.x = Math.PI * 0.5;
    barrelMesh.position.set(0, L.barrelY, L.barrelStartZ);
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rBarrel * 1.42, -0.016 * S], [L.rBarrel * 1.48, 0],
        [L.rBarrel * 1.42, 0.016 * S], [0, 0.016 * S]
    ], 14);
    for (let i = 0; i < 2; i++) {
        const col = makeMesh(`barrel_cooling_collar_${i}`, collarGeo, matBrass);
        col.rotation.x = Math.PI * 0.5;
        col.position.set(0, L.barrelY, L.barrelStartZ + L.barrelLen * (0.28 + i * 0.38));
        animGroup.add(col);
    }
    collarGeo.dispose();

    const brakeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.044 * S, -0.036 * S], [0.044 * S, -0.036 * S],
        [0.052 * S, 0], [0.044 * S, 0.036 * S],
        [-0.044 * S, 0.036 * S], [-0.052 * S, 0]
    ], 0.064 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const muzzleBrake = markNamedPart(makeMesh('muzzle_brake', brakeGeo, matFrame));
    muzzleBrake.position.set(0, L.barrelY, L.barrelMaxZ - 0.032 * S);
    animGroup.add(muzzleBrake);
    brakeGeo.dispose();

    const foreRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, L.barrelLen * 0.62, 0.010 * S, 2, 2.4));
    const foreRail = markNamedPart(makeMesh('forend_rail_base', foreRailGeo, matBody));
    foreRail.position.set(0, L.barrelY - 0.052 * S, L.barrelStartZ + L.barrelLen * 0.36);
    animGroup.add(foreRail);
    foreRailGeo.dispose();

    const fgGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.105 * S, 0.046 * S, 0.012 * S, 2, 2.5));
    const foregrip = markNamedPart(makeMesh('foregrip_angled', fgGeo, matGrip));
    foregrip.position.set(0, 0.022 * S, L.foregripZ);
    foregrip.rotation.x = -0.26;
    animGroup.add(foregrip);
    fgGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.034 * S, 0.078 * S, 0.010 * S, 2, 2.4));
    const coreBezel = makeMesh('core_housing_bezel', bezelGeo, matBrass);
    coreBezel.position.set(0, L.railTopY + 0.008 * S, -0.005 * S);
    animGroup.add(coreBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.railTopY + 0.040 * S, -0.005 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matCore, false));
    gemGeo.dispose();

    if (attachmentStyle === 'compact_shroud') {
        const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.068 * S, L.barrelLen * 0.56, 0.014 * S, 2, 2.5));
        const shroud = markNamedPart(makeMesh('compact_barrel_shroud', shroudGeo, matBody));
        shroud.position.set(0, L.barrelY + 0.006 * S, L.barrelStartZ + L.barrelLen * 0.34);
        animGroup.add(shroud);
        shroudGeo.dispose();

        const sightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.034 * S, 0.048 * S, 0.006 * S, 2, 2.4));
        const ironSight = makeMesh('compact_iron_sight', sightGeo, matFrame);
        ironSight.position.set(0, L.railTopY + 0.022 * S, 0.145 * S);
        animGroup.add(ironSight);
        sightGeo.dispose();
    } else {
        const yokeZ = L.barrelStartZ + L.barrelLen * 0.62;
        const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.132 * S, 0.066 * S, 0.064 * S, 0.012 * S, 2, 2.5));
        const prodYoke = markNamedPart(makeMesh('bolt_prod_yoke', yokeGeo, matFrame));
        prodYoke.position.set(0, L.barrelY, yokeZ);
        animGroup.add(prodYoke);
        yokeGeo.dispose();

        const prodSpan = (attachmentStyle === 'heavy_siege' ? 0.285 : 0.235) * S;
        const camGeo = makeLatheProfile([
            [0, -0.016 * S], [0.028 * S, -0.016 * S], [0.032 * S, 0], [0.028 * S, 0.016 * S], [0, 0.016 * S]
        ], 12);
        for (const [idx, sx] of [-1, 1].entries()) {
            const tipPos = [sx * prodSpan, L.barrelY + 0.008 * S, yokeZ - 0.135 * S];
            const limbGeo = makeTaperedTube([
                [sx * 0.048 * S, L.barrelY, yokeZ],
                [sx * (prodSpan * 0.56), L.barrelY + 0.006 * S, yokeZ - 0.028 * S],
                tipPos
            ], [0.022 * S, 0.017 * S, 0.012 * S], 10, 8, { profile: 'rect', aspect: 1.4, normalHint: [0, 1, 0] });
            animGroup.add(markNamedPart(makeMesh(`bolt_prod_limb_${idx}`, limbGeo, matBody)));
            limbGeo.dispose();

            const cam = makeMesh(`prod_pulley_cam_${idx}`, camGeo, matBrass);
            cam.position.set(tipPos[0], tipPos[1], tipPos[2]);
            animGroup.add(cam);

            makeStrutBetween(`kinetic_bowstring_${idx}`, tipPos, [sx * 0.036 * S, L.barrelY + 0.032 * S, L.recZ + 0.06 * S], [0.0045 * S, 0.0045 * S], matMetal, { embed: 0.008 * S, radialSeg: 6, parent: animGroup });
        }
        camGeo.dispose();

        const opticGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.054 * S, 0.118 * S, 0.012 * S, 2, 2.5));
        const holoOptic = markNamedPart(makeMesh('tactical_holo_optic', opticGeo, matFrame));
        holoOptic.position.set(0, L.railTopY + 0.034 * S, 0.125 * S);
        animGroup.add(holoOptic);
        opticGeo.dispose();

        const lensGeo = makeLatheProfile([[0, -0.006 * S], [0.020 * S, -0.006 * S], [0.020 * S, 0.006 * S], [0, 0.006 * S]], 12);
        const lens = makeMesh('optic_front_lens', lensGeo, matGlass, false);
        lens.rotation.x = Math.PI * 0.5;
        lens.position.set(0, L.railTopY + 0.034 * S, 0.184 * S);
        animGroup.add(lens);
        lensGeo.dispose();
    }

    if (attachmentStyle === 'heavy_siege') {
        const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.068 * S, 0.18 * S, 0.006 * S, 2, 2.4));
        for (const [idx, sx] of [-1, 1].entries()) {
            const fin = markNamedPart(makeMesh(`siege_blast_fin_${idx}`, finGeo, matBrass));
            fin.position.set(sx * 0.058 * S, L.barrelY - 0.026 * S, L.barrelStartZ + L.barrelLen * 0.44);
            animGroup.add(fin);
        }
        finGeo.dispose();

        const podGeo = makeLatheProfile([
            [0, -0.058 * S], [0.026 * S, -0.058 * S], [0.028 * S, 0.044 * S], [0.018 * S, 0.058 * S], [0, 0.058 * S]
        ], 12);
        const rangePod = markNamedPart(makeMesh('siege_rangefinder_pod', podGeo, matBody));
        rangePod.rotation.x = Math.PI * 0.5;
        rangePod.position.set(-0.048 * S, L.railTopY + 0.046 * S, 0.125 * S);
        animGroup.add(rangePod);
        podGeo.dispose();
    }

    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const [ix, sx] of [-1, 1].entries()) {
        for (const [iz, zOff] of [-0.095 * S, 0.115 * S].entries()) {
            const riv = makeMesh(`receiver_rivet_${ix}_${iz}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.recW * 0.50), L.recY + 0.046 * S, L.recZ + zOff);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, 0.012 * S, L.foregripZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.railTopY + 0.006 * S, 0.125 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_launcher_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}