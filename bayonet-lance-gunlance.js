// Asset: bayonet_lance_gunlance | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi Bayonet Lance Gunlance with 6-shell rotating breech, Wyvern-Fire core, and folding bayonet.

export const meta = {
    id: 'bayonet_lance_gunlance',
    name: 'Bayonet Lance Gunlance',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core', 'rotating_cylinder', 'folding_bayonet'],
    sceneTags: ['weapon', 'lance', 'gunlance', 'bayonet', 'paladin', 'steampunk', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lanceLength: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.25, step: 0.08 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.44, step: 0.04 },
        hasBlastShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Wyvern Gunlance', values: { rarity: 'legendary', accentColor: '', lanceLength: 1.05, guardWidth: 0.36, hasBlastShield: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Skirmisher Bayonet Lance', values: { rarity: 'rare', accentColor: '', lanceLength: 0.85, guardWidth: 0.28, hasBlastShield: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Imperial Siege Gunlance', values: { rarity: 'legendary', accentColor: '', lanceLength: 1.25, guardWidth: 0.44, hasBlastShield: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overcharged Arc Gunlance', values: { rarity: 'epic', accentColor: '#00E5FF', lanceLength: 1.08, guardWidth: 0.36, hasBlastShield: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Vanguard Striker Lance', values: { rarity: 'epic', accentColor: '#FF9E2C', lanceLength: 0.96, guardWidth: 0.42, hasBlastShield: false, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['imperial_tower_shield', 'jousting_knight_lance', 'bayonet_flintlock_rifle', 'wyvern_shell_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeLatheProfile, makeRoundedBox, makeRecessedPanel,
        makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lanceLength = clamp(options.lanceLength, 0.85, 1.25, 1.05);
    const guardWidth = clamp(options.guardWidth, 0.28, 0.44, 0.36);
    const hasBlastShield = options.hasBlastShield !== undefined ? Boolean(options.hasBlastShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, lanceLength, guardWidth, hasBlastShield, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C2CFD9', brass: '#8D9AA8', iron: '#353C46', grip: '#4E3424', cloth: '#2F6FD6', glow: '#00E5FF' },
        epic: { blade: '#B8C4D8', brass: '#6D5B8C', iron: '#282C38', grip: '#3D2A38', cloth: '#9B6AF5', glow: '#A371F7' },
        legendary: { blade: '#D8E1EA', brass: '#D4A24C', iron: '#333A44', grip: '#5A3A22', cloth: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.28 * S,
        rGrip: 0.026 * S,
        guardW: guardWidth * S,
        guardThickX: 0.076 * S,
        breechH: 0.21 * S,
        breechW: 0.118 * S,
        breechD: 0.132 * S,
        rDrum: 0.056 * S,
        rShell: 0.015 * S,
        drumH: 0.116 * S,
        barrelLen: lanceLength * 0.68 * S,
        rBarrelBase: 0.054 * S,
        rBarrelMid: 0.044 * S,
        rBarrelMuzzle: 0.058 * S,
        bayonetLen: lanceLength * 0.72 * S,
        bayonetThickX: 0.042 * S,
        hasBlastShield
    });

    const matBlade = makeMat('mat_gl_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matBrass = makeMat('mat_gl_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_gl_iron', 'metal_hardware', { color: pal.iron, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82, microKind: 'panel_lines' });
    const matGrip = makeMat('mat_gl_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_gl_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_gl_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gl_blade) matByName.mat_gl_blade.color.set(p.blade);
        if (matByName.mat_gl_brass) matByName.mat_gl_brass.color.set(p.brass);
        if (matByName.mat_gl_iron) matByName.mat_gl_iron.color.set(p.iron);
        if (matByName.mat_gl_grip) matByName.mat_gl_grip.color.set(p.grip);
        if (matByName.mat_gl_cloth) matByName.mat_gl_cloth.color.set(p.cloth);
        if (matByName.mat_gl_core) {
            matByName.mat_gl_core.color.set(g);
            setDayEmissive(matByName.mat_gl_core, g, 0.38);
            setNightEmissive(matByName.mat_gl_core, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'gunlance_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const counterGeo = makeLatheProfile([
        [0, -0.088 * S], [0.022 * S, -0.082 * S], [0.044 * S, -0.048 * S],
        [0.036 * S, -0.012 * S], [0.028 * S, 0.012 * S], [0, 0.012 * S]
    ], 12);
    const counterWeight = markNamedPart(makeMesh('gunlance_pommel_counterweight', bakeConvexEdgeHighlight(counterGeo, 0.12), matIron));
    counterWeight.position.set(0, gripRes.pommelBottomY + 0.008 * S, 0);
    animGroup.add(counterWeight);
    counterGeo.dispose();

    const guardY = gripRes.topY + 0.024 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 0.82, 0.018 * S], [-hw * 0.55, -0.032 * S], [0, -0.046 * S],
        [hw * 0.62, -0.030 * S], [hw, 0.024 * S], [hw * 0.88, 0.062 * S],
        [hw * 0.34, 0.042 * S], [0, 0.060 * S], [-hw * 0.34, 0.040 * S], [-hw * 0.76, 0.052 * S]
    ], L.guardThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('gunlance_crossguard', guardGeo, matBrass));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sz of [-1, 1]) {
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.010 * S, sz * (hw * 0.54));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const breechBaseY = guardY + 0.048 * S;
    const breechCenterY = breechBaseY + L.breechH * 0.5;
    const breechTopY = breechBaseY + L.breechH;

    const yokeBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.breechW, 0.048 * S, L.breechD, 0.012 * S, 2, 2.5));
    const yokeBot = markNamedPart(makeMesh('breech_yoke_lower', yokeBotGeo, matIron));
    yokeBot.position.set(0, breechBaseY + 0.018 * S, 0);
    animGroup.add(yokeBot);
    yokeBotGeo.dispose();

    const yokeTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.breechW * 1.04, 0.052 * S, L.breechD * 1.02, 0.012 * S, 2, 2.5));
    const yokeTop = markNamedPart(makeMesh('breech_yoke_upper', yokeTopGeo, matIron));
    yokeTop.position.set(0, breechTopY - 0.018 * S, 0);
    animGroup.add(yokeTop);
    yokeTopGeo.dispose();

    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.breechW * 0.62, L.breechH + 0.016 * S, 0.044 * S, 0.010 * S, 2, 2.45));
    const breechSpine = markNamedPart(makeMesh('breech_rear_spine', spineGeo, matIron));
    breechSpine.position.set(0, breechCenterY, -L.breechD * 0.44);
    animGroup.add(breechSpine);
    spineGeo.dispose();

    const frontStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.breechW * 0.46, L.breechH + 0.016 * S, 0.036 * S, 0.009 * S, 2, 2.45));
    const breechFrontStrap = makeMesh('breech_front_bridge', frontStrapGeo, matBrass);
    breechFrontStrap.position.set(0, breechCenterY, L.breechD * 0.45);
    animGroup.add(breechFrontStrap);
    frontStrapGeo.dispose();

    const gaugeMat = makeCanvasDecal('mat_gl_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.8, Math.PI * 1.95);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.08, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.24, metalness: 0.28, clipCircle: true });

    for (const sx of [-1, 1]) {
        const cheekGeo = makeRecessedPanel(0.024 * S, 0.056 * S, 0.072 * S, 0.010 * S, 0.008 * S, 0.004 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const cheek = makeMesh(`breech_cheek_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(cheekGeo, 0.10), matBrass);
        cheek.position.set(sx * (L.breechW * 0.52), breechTopY - 0.018 * S, -0.006 * S);
        animGroup.add(cheek);
        cheekGeo.dispose();
        mountSurfaceDecal(`breech_gauge_${sx > 0 ? 'l' : 'r'}`, cheek, gaugeMat, [0.044 * S, 0.044 * S], {
            face: sx > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    const cylinderPivot = markNamedPart(mountPivotAtLocal('cylinder_pivot', animGroup, [0, breechCenterY, 0], {
        role: 'revolver_cylinder', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const drumGeo = makeLatheProfile([
        [0, -L.drumH * 0.52], [L.rDrum * 0.74, -L.drumH * 0.52], [L.rDrum * 0.84, -L.drumH * 0.42],
        [L.rDrum * 0.72, -L.drumH * 0.24], [L.rDrum * 0.72, L.drumH * 0.24],
        [L.rDrum * 0.84, L.drumH * 0.42], [L.rDrum * 0.74, L.drumH * 0.52], [0, L.drumH * 0.52]
    ], 14);
    cylinderPivot.add(makeMesh('gunlance_shell_drum', bakeConvexEdgeHighlight(drumGeo, 0.12), matIron));
    drumGeo.dispose();

    const shellGeo = makeLatheProfile([
        [0, -L.drumH * 0.46], [L.rShell * 1.12, -L.drumH * 0.46], [L.rShell * 1.12, -L.drumH * 0.34],
        [L.rShell, -L.drumH * 0.32], [L.rShell, L.drumH * 0.34], [L.rShell * 0.74, L.drumH * 0.46], [0, L.drumH * 0.46]
    ], 10);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const shell = makeMesh(`gunlance_shell_${i}`, shellGeo, matBrass);
        shell.position.set(Math.cos(ang) * (L.rDrum * 0.86), 0, Math.sin(ang) * (L.rDrum * 0.86));
        cylinderPivot.add(shell);
    }
    shellGeo.dispose();

    const coreY = breechTopY + 0.044 * S;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    corePivot.add(makeMesh('gunlance_wyvern_core', gemGeo, matGem, false));
    gemGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(0.048 * S, 0.008 * S, 8, 16);
    const cageRing = makeMesh('wyvern_core_cage_ring', cageRingGeo, matBrass);
    cageRing.rotation.x = Math.PI * 0.5;
    cageRing.position.set(0, coreY, 0);
    animGroup.add(cageRing);
    cageRingGeo.dispose();

    for (const sx of [-1, 1]) {
        const strutGeo = makeRoundedBox(0.016 * S, 0.096 * S, 0.024 * S, 0.004 * S, 2, 2.4);
        const strut = makeMesh(`core_cage_pillar_${sx > 0 ? 'l' : 'r'}`, strutGeo, matIron);
        strut.position.set(sx * 0.046 * S, coreY, 0);
        animGroup.add(strut);
        strutGeo.dispose();
    }

    const barrelBaseY = coreY + 0.034 * S;
    const barrelTopY = barrelBaseY + L.barrelLen;
    const barrelGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrelBase * 1.16, 0],
        [L.rBarrelBase * 1.18, 0.048 * S],
        [L.rBarrelBase, 0.072 * S],
        [L.rBarrelBase * 0.94, L.barrelLen * 0.34],
        [L.rBarrelMid * 1.16, L.barrelLen * 0.38],
        [L.rBarrelMid * 1.16, L.barrelLen * 0.44],
        [L.rBarrelMid, L.barrelLen * 0.48],
        [L.rBarrelMid * 0.92, L.barrelLen * 0.84],
        [L.rBarrelMuzzle, L.barrelLen * 0.89],
        [L.rBarrelMuzzle * 1.04, L.barrelLen * 0.96],
        [L.rBarrelMuzzle * 0.82, L.barrelLen],
        [0, L.barrelLen]
    ], 16);
    const barrelMesh = markNamedPart(makeMesh('gunlance_cannon_barrel', bakeConvexEdgeHighlight(barrelGeo, 0.13), matIron));
    barrelMesh.position.set(0, barrelBaseY, 0);
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    const muzzleCapGeo = makeLatheProfile([
        [0, 0], [L.rBarrelMuzzle * 0.56, 0], [L.rBarrelMuzzle * 0.56, 0.012 * S], [0, 0.012 * S]
    ], 12);
    const muzzleBore = makeMesh('gunlance_muzzle_bore', muzzleCapGeo, matGem, false);
    muzzleBore.position.set(0, barrelTopY - 0.004 * S, 0);
    animGroup.add(muzzleBore);
    muzzleCapGeo.dispose();

    const collarMidGeo = makeBeveledExtrude([
        [-0.056 * S, -0.022 * S], [0.064 * S, -0.022 * S], [0.068 * S, 0.022 * S], [-0.056 * S, 0.022 * S]
    ], 0.106 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 });
    const collarMid = markNamedPart(makeMesh('barrel_mid_collar', bakeConvexEdgeHighlight(collarMidGeo, 0.14), matBrass));
    collarMid.position.set(0, barrelBaseY + L.barrelLen * 0.41, 0.004 * S);
    animGroup.add(collarMid);
    collarMidGeo.dispose();

    const collarTopGeo = makeBeveledExtrude([
        [-0.062 * S, -0.024 * S], [0.068 * S, -0.024 * S], [0.072 * S, 0.024 * S], [-0.062 * S, 0.024 * S]
    ], 0.114 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 });
    const collarTop = makeMesh('barrel_muzzle_collar', bakeConvexEdgeHighlight(collarTopGeo, 0.14), matBrass);
    collarTop.position.set(0, barrelBaseY + L.barrelLen * 0.91, 0.002 * S);
    animGroup.add(collarTop);
    collarTopGeo.dispose();

    for (const sx of [-1, 1]) {
        const tubeGeo = makeTaperedTube([
            [sx * 0.048 * S, breechTopY - 0.012 * S, -0.018 * S],
            [sx * 0.068 * S, coreY + 0.028 * S, -0.022 * S],
            [sx * 0.064 * S, barrelBaseY + L.barrelLen * 0.24, -0.016 * S],
            [sx * 0.048 * S, barrelBaseY + L.barrelLen * 0.41, -0.008 * S]
        ], [0.011 * S, 0.012 * S, 0.011 * S, 0.010 * S], 14, 8);
        const tube = makeMesh(`thermal_gas_tube_${sx > 0 ? 'l' : 'r'}`, tubeGeo, matBrass);
        animGroup.add(tube);
        tubeGeo.dispose();
    }

    const ventSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.barrelLen * 0.72, 0.036 * S, 0.008 * S, 2, 2.4));
    const ventSpine = markNamedPart(makeMesh('barrel_rear_vent_spine', ventSpineGeo, matBrass));
    ventSpine.position.set(0, barrelBaseY + L.barrelLen * 0.48, -L.rBarrelMid * 1.12);
    animGroup.add(ventSpine);
    ventSpineGeo.dispose();

    const ventRibGeo = makeRoundedBox(0.056 * S, 0.018 * S, 0.034 * S, 0.005 * S, 2, 2.4);
    for (let i = 0; i < 3; i++) {
        const rib = makeMesh(`barrel_vent_rib_${i}`, ventRibGeo, matIron);
        rib.position.set(0, barrelBaseY + L.barrelLen * (0.56 + i * 0.11), -L.rBarrelMid * 1.38);
        animGroup.add(rib);
    }
    ventRibGeo.dispose();

    const bayonetMountY = barrelBaseY + L.barrelLen * 0.41;
    const bayonetMountZ = L.rBarrelBase * 0.96;
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.072 * S, 0.054 * S, 0.010 * S, 2, 2.45));
    const bayonetLug = markNamedPart(makeMesh('bayonet_mount_lug', lugGeo, matIron));
    bayonetLug.position.set(0, bayonetMountY, bayonetMountZ - 0.010 * S);
    animGroup.add(bayonetLug);
    lugGeo.dispose();

    const bayonetPivot = markNamedPart(mountPivotAtLocal('bayonet_pivot', animGroup, [0, bayonetMountY, bayonetMountZ], {
        role: 'bayonet_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-110, 0] }
    }));

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.016 * S, -0.015 * S],
        [0.088 * S, 0.020 * S],
        [0.132 * S, L.bayonetLen * 0.24],
        [0.120 * S, L.bayonetLen * 0.54],
        [0.072 * S, L.bayonetLen * 0.80],
        [-0.012 * S, L.bayonetLen],
        [-0.038 * S, L.bayonetLen * 0.82],
        [-0.022 * S, L.bayonetLen * 0.56],
        [-0.018 * S, 0.055 * S]
    ], L.bayonetThickX, 0.014 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.16);
    const bayonetBlade = markNamedPart(makeMesh('gunlance_bayonet_blade', bladeGeo, matBlade));
    bayonetPivot.add(bayonetBlade);
    bladeGeo.dispose();

    const fullerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.018 * S, L.bayonetLen * 0.14],
        [0.056 * S, L.bayonetLen * 0.22],
        [0.048 * S, L.bayonetLen * 0.66],
        [0.012 * S, L.bayonetLen * 0.76],
        [0.004 * S, L.bayonetLen * 0.64],
        [0.008 * S, L.bayonetLen * 0.22]
    ], L.bayonetThickX * 1.18, 0.005 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.10);
    const bayonetFuller = makeMesh('bayonet_blade_fuller', fullerGeo, matIron);
    bayonetPivot.add(bayonetFuller);
    fullerGeo.dispose();

    if (roleProfile.enableEnergyCore) {
        const runeGeo = makeRoundedBox(L.bayonetThickX * 1.28, L.bayonetLen * 0.36, 0.012 * S, 0.004 * S, 2, 2.4);
        const bayonetRune = makeMesh('bayonet_thermal_rune', runeGeo, matGem, false);
        bayonetRune.position.set(0, L.bayonetLen * 0.44, 0.028 * S);
        bayonetPivot.add(bayonetRune);
        runeGeo.dispose();
    }

    const hookGeo = makeBeveledExtrude([
        [0, -0.014 * S], [0.042 * S, 0.008 * S], [0.022 * S, 0.032 * S], [-0.010 * S, 0.016 * S]
    ], L.bayonetThickX * 0.82, 0.005 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 });
    for (let i = 0; i < 2; i++) {
        const hook = makeMesh(`bayonet_breaker_tooth_${i}`, bakeConvexEdgeHighlight(hookGeo, 0.12), matBrass);
        hook.position.set(0, L.bayonetLen * (0.14 + i * 0.12), 0.108 * S + i * 0.012 * S);
        bayonetPivot.add(hook);
    }
    hookGeo.dispose();

    if (L.hasBlastShield) {
        const shieldW = 0.21 * S;
        const shieldH = 0.24 * S;
        const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-shieldW * 0.42, -shieldH * 0.46],
            [shieldW * 0.42, -shieldH * 0.46],
            [shieldW * 0.50, -shieldH * 0.06],
            [shieldW * 0.34, shieldH * 0.48],
            [0, shieldH * 0.56],
            [-shieldW * 0.34, shieldH * 0.48],
            [-shieldW * 0.50, -shieldH * 0.06]
        ], 0.032 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2 }), 0.14);
        const blastShield = markNamedPart(makeMesh('gunlance_blast_shield', shieldGeo, matIron));
        blastShield.position.set(0, breechCenterY + 0.012 * S, L.breechD * 0.68);
        animGroup.add(blastShield);
        shieldGeo.dispose();

        const rimGeo = bakeConvexEdgeHighlight(makeRoundedBox(shieldW * 0.86, 0.028 * S, 0.042 * S, 0.008 * S, 2, 2.45));
        const shieldRim = makeMesh('blast_shield_brow_rim', rimGeo, matBrass);
        shieldRim.position.set(0, breechCenterY + shieldH * 0.36, L.breechD * 0.70);
        animGroup.add(shieldRim);
        rimGeo.dispose();

        const crestMat = makeCanvasDecal('mat_gl_crest', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.iron;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.brass;
            ctx2d.lineWidth = 12;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.16);
            ctx2d.lineTo(w * 0.74, h * 0.52);
            ctx2d.lineTo(w * 0.5, h * 0.84);
            ctx2d.lineTo(w * 0.26, h * 0.52);
            ctx2d.closePath();
            ctx2d.fill();
        }, { width: 256, height: 256, roughness: 0.26, metalness: 0.32, clipCircle: true });
        mountSurfaceDecal('blast_shield_crest', blastShield, crestMat, [0.115 * S, 0.115 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
        });

        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.055 * S], [0.068 * S, -0.022 * S], [0.054 * S, 0.068 * S], [-0.012 * S, 0.042 * S]
        ], 0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
        for (const sx of [-1, 1]) {
            const fin = makeMesh(`barrel_heat_fin_${sx > 0 ? 'l' : 'r'}`, finGeo, matBrass);
            fin.position.set(sx * (L.rBarrelMid * 1.15), barrelBaseY + L.barrelLen * 0.68, -0.008 * S);
            fin.scale.x = sx > 0 ? 1 : 1;
            if (sx < 0) fin.rotation.y = Math.PI;
            animGroup.add(fin);
        }
        finGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('gunlance_pommel_ring', ringGeo, matBrass);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.084 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.092 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('gunlance_pennant_tassel', [
            [0, 0, 0], [0.008 * S, -0.070 * S, -0.012 * S], [0.014 * S, -0.142 * S, -0.018 * S]
        ], [0.018 * S, 0.028 * S, 0.009 * S], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    const tipY = Math.max(barrelTopY, bayonetMountY + L.bayonetLen);
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.105 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_gunlance_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}