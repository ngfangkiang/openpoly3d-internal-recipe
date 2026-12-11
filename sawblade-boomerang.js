// Asset: sawblade_boomerang | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
// Chunky vinyl-chibi mechanical sawblade boomerang with gyro saw rotor, serrated wings, and skinned wrist lanyard.

export const meta = {
    id: 'sawblade_boomerang',
    name: 'Sawblade Boomerang',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'thrown_boomerang', 'rotary_blade', 'energy_core'],
    sceneTags: ['weapon', 'boomerang', 'sawblade', 'thrown', 'industrial', 'ranger', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.62, max: 0.96, step: 0.06 },
        sawRadius: { type: 'number', group: 'proportion', default: 0.16, min: 0.12, max: 0.20, step: 0.01 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'full_rig', options: ['full_rig', 'tassel_guard', 'blade_only'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Apex Gyro Sawblade',
            values: { rarity: 'legendary', accentColor: '', bladeLength: 0.78, sawRadius: 0.16, attachmentStyle: 'full_rig', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scout Ripper Wing',
            values: { rarity: 'rare', accentColor: '', bladeLength: 0.62, sawRadius: 0.12, attachmentStyle: 'blade_only', nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Titan Shredder Arc',
            values: { rarity: 'legendary', accentColor: '', bladeLength: 0.96, sawRadius: 0.20, attachmentStyle: 'full_rig', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Plasma Night Reaver',
            values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.82, sawRadius: 0.17, attachmentStyle: 'full_rig', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Heavy Knuckle Saw',
            values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.72, sawRadius: 0.19, attachmentStyle: 'tassel_guard', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['cyber_chakram_disc', 'scrap_buzzsaw_axe', 'tactical_wrist_launcher', 'mechanical_gear_quiver'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeCogPoints, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.62, 0.96, 0.78);
    const sawRadius = clamp(options.sawRadius, 0.12, 0.20, 0.16);
    const attachmentStyle = pick(options.attachmentStyle, ['full_rig', 'tassel_guard', 'blade_only'], 'full_rig');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, sawRadius, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C2CEDB', guard: '#7E8A99', core: '#2E3440', grip: '#4E3524', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { blade: '#B8C4D8', guard: '#6A4E85', core: '#242834', grip: '#3A2838', tassel: '#A371F7', glow: '#C45BFF' },
        legendary: { blade: '#DCE4EC', guard: '#D4A24C', core: '#2D323C', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasKnuckleGuard = attachmentStyle !== 'blade_only';
    const hasWristTassel = attachmentStyle === 'full_rig';

    const L = strictLayout({
        S,
        gripLen: 0.23 * S,
        rGrip: 0.024 * S,
        spineThickX: 0.044 * S,
        hubThickX: 0.068 * S,
        rSaw: sawRadius * S,
        rHub: 0.064 * S,
        rCore: 0.036 * S,
        wingLen: (bladeLength - 0.24) * S,
        counterLen: 0.27 * S,
        guardThickX: 0.062 * S
    });

    const matBlade = makeMat('mat_sb_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matGuard = makeMat('mat_sb_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_sb_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
    });
    const matGrip = makeMat('mat_sb_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_sb_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_sb_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sb_blade) matByName.mat_sb_blade.color.set(p.blade);
        if (matByName.mat_sb_guard) matByName.mat_sb_guard.color.set(p.guard);
        if (matByName.mat_sb_core) matByName.mat_sb_core.color.set(p.core);
        if (matByName.mat_sb_grip) matByName.mat_sb_grip.color.set(p.grip);
        if (matByName.mat_sb_tassel) matByName.mat_sb_tassel.color.set(p.tassel);
        if (matByName.mat_sb_gem) {
            matByName.mat_sb_gem.color.set(g);
            setDayEmissive(matByName.mat_sb_gem, g, 0.35);
            setNightEmissive(matByName.mat_sb_gem, g, 1.50);
        }
    });

    // 1. Ergonomic wrapped grip centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Sculpted bolster collar bridging grip into boomerang elbow
    const bolsterY = gripRes.topY + 0.018 * S;
    const bolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.048 * S, -0.024 * S], [0.068 * S, -0.020 * S],
        [0.088 * S, 0.022 * S], [0.042 * S, 0.052 * S],
        [-0.042 * S, 0.046 * S], [-0.058 * S, 0.010 * S]
    ], L.guardThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const bolsterMesh = markNamedPart(makeMesh('boomerang_bolster', bolsterGeo, matGuard));
    bolsterMesh.position.set(0, bolsterY, 0.008 * S);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    // 3. Boomerang elbow hub coordinates (YZ plane, thickness along X)
    const hubY = bolsterY + 0.105 * S;
    const hubZ = 0.068 * S;
    const tipY = hubY + L.wingLen;

    // 4. Swept upper boomerang wing with chunky serrated leading-edge saw teeth
    const wLen = L.wingLen;
    const upperWingPts = [
        [-0.045 * S, -0.068 * S],
        [0.036 * S, -0.058 * S],
        [0.105 * S, 0.05 * wLen],
        [0.175 * S, 0.16 * wLen],
        [0.132 * S, 0.24 * wLen],
        [0.210 * S, 0.36 * wLen],
        [0.155 * S, 0.44 * wLen],
        [0.215 * S, 0.57 * wLen],
        [0.148 * S, 0.65 * wLen],
        [0.185 * S, 0.77 * wLen],
        [0.102 * S, 0.84 * wLen],
        [0.108 * S, 0.94 * wLen],
        [0.018 * S, 1.00 * wLen],
        [-0.055 * S, 0.88 * wLen],
        [-0.018 * S, 0.64 * wLen],
        [-0.004 * S, 0.38 * wLen],
        [-0.038 * S, 0.14 * wLen]
    ];
    const upperWingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        upperWingPts, L.spineThickX, 0.010 * S,
        { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }
    ), 0.16);
    const upperWingMesh = markNamedPart(makeMesh('boomerang_upper_wing', upperWingGeo, matBlade));
    upperWingMesh.position.set(0, hubY, hubZ);
    animGroup.add(upperWingMesh);
    upperWingGeo.dispose();

    // 5. Swept lower counter-wing extending forward (+Z) clear of grip hand
    const cLen = L.counterLen;
    const lowerWingPts = [
        [-0.035 * S, 0.042 * S],
        [0.045 * S, 0.048 * S],
        [0.38 * cLen, 0.018 * S],
        [0.52 * cLen, 0.052 * S],
        [0.64 * cLen, 0.002 * S],
        [0.80 * cLen, 0.026 * S],
        [0.86 * cLen, -0.024 * S],
        [1.00 * cLen, -0.058 * S],
        [0.84 * cLen, -0.108 * S],
        [0.54 * cLen, -0.095 * S],
        [0.22 * cLen, -0.068 * S],
        [-0.025 * S, -0.048 * S]
    ];
    const lowerWingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        lowerWingPts, L.spineThickX * 0.92, 0.009 * S,
        { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }
    ), 0.15);
    const lowerWingMesh = markNamedPart(makeMesh('boomerang_lower_wing', lowerWingGeo, matBlade));
    lowerWingMesh.position.set(0, hubY - 0.012 * S, hubZ + 0.025 * S);
    animGroup.add(lowerWingMesh);
    lowerWingGeo.dispose();

    // 6. Dark structural inner spine ribs along upper & lower wings (stepped proud >= 8mm)
    const upperSpineGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [0, hubY - 0.045 * S, hubZ - 0.012 * S],
        [0, hubY + 0.28 * wLen, hubZ + 0.068 * S],
        [0, hubY + 0.62 * wLen, hubZ + 0.082 * S],
        [0, hubY + 0.88 * wLen, hubZ + 0.028 * S]
    ], [0.026 * S, 0.024 * S, 0.020 * S, 0.013 * S], 12, 8, { profile: 'rect', aspect: 1.15 }));
    const upperSpineMesh = markNamedPart(makeMesh('wing_upper_spine', upperSpineGeo, matCore));
    animGroup.add(upperSpineMesh);
    upperSpineGeo.dispose();

    const lowerSpineGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [0, hubY - 0.010 * S, hubZ + 0.020 * S],
        [0, hubY - 0.036 * S, hubZ + 0.52 * cLen],
        [0, hubY - 0.068 * S, hubZ + 0.86 * cLen]
    ], [0.024 * S, 0.020 * S, 0.012 * S], 10, 8, { profile: 'rect', aspect: 1.12 }));
    const lowerSpineMesh = markNamedPart(makeMesh('wing_lower_spine', lowerSpineGeo, matCore));
    animGroup.add(lowerSpineMesh);
    lowerSpineGeo.dispose();

    // 7. Heavy elbow bearing housing with unobstructed +X/-X faces for decals
    const hubHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.hubThickX, 0.135 * S, 0.145 * S, 0.018 * S, 2, 2.5
    ), 0.12);
    const hubHousingMesh = markNamedPart(makeMesh('boomerang_hub_housing', hubHousingGeo, matCore));
    hubHousingMesh.position.set(0, hubY - 0.008 * S, hubZ - 0.010 * S);
    animGroup.add(hubHousingMesh);
    hubHousingGeo.dispose();

    // Brass reinforcement collar straps hugging the hub housing
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.hubThickX + 0.012 * S, 0.034 * S, 0.156 * S, 0.008 * S, 2, 2.4
    ), 0.14);
    const hubStrapTop = makeMesh('hub_strap_top', strapGeo, matGuard);
    hubStrapTop.position.set(0, hubY + 0.048 * S, hubZ - 0.010 * S);
    animGroup.add(hubStrapTop);
    const hubStrapBot = makeMesh('hub_strap_bot', strapGeo, matGuard);
    hubStrapBot.position.set(0, hubY - 0.062 * S, hubZ - 0.010 * S);
    animGroup.add(hubStrapBot);
    strapGeo.dispose();

    // 8. 256px industrial hazard / guild emblem decals on both +X and -X hub faces
    const emblemMat = makeCanvasDecal('mat_sb_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.46, w * 0.22, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.core;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.46, w * 0.10, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.blade;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MK-IV', w * 0.5, h * 0.84, w - 40);
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.28 });

    mountSurfaceDecal('hub_emblem_l', hubHousingMesh, emblemMat, [0.064 * S, 0.064 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0.018 * S, 0], parent: animGroup
    });
    mountSurfaceDecal('hub_emblem_r', hubHousingMesh, emblemMat, [0.064 * S, 0.064 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, offsetUV: [-0.018 * S, 0], parent: animGroup
    });

    // 9. Spinning Circular Sawblade Rotor (ring_1_pivot, continuous X-axis spin)
    const sawCenterY = hubY + 0.015 * S;
    const sawCenterZ = hubZ + 0.062 * S;
    const sawPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, sawCenterY, sawCenterZ], {
        role: 'rotary_blade', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 96, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const cogPts = makeCogPoints(12, L.rSaw, L.rSaw * 0.77, 0.44);
    const sawDiscGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        cogPts, 0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }
    ), 0.18);
    sawPivot.add(markNamedPart(makeMesh('sawblade_rotor_disc', sawDiscGeo, matBlade)));
    sawDiscGeo.dispose();

    // Stepped lathe hub collar centered on sawblade axle (X axis via rotation.z = -PI/2)
    const sawHubHalfX = 0.022 * S;
    const sawHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -sawHubHalfX], [L.rHub * 0.65, -sawHubHalfX],
        [L.rHub * 0.85, -sawHubHalfX * 0.68], [L.rHub, -sawHubHalfX * 0.42],
        [L.rHub, sawHubHalfX * 0.42], [L.rHub * 0.85, sawHubHalfX * 0.68],
        [L.rHub * 0.65, sawHubHalfX], [0, sawHubHalfX]
    ], 16), 0.14);
    const sawHubMesh = makeMesh('sawblade_hub_collar', sawHubGeo, matGuard);
    sawHubMesh.rotation.z = -Math.PI * 0.5;
    sawPivot.add(sawHubMesh);
    sawHubGeo.dispose();

    // Glowing inner plasma ring tracks on both +X and -X sides of saw rotor
    const ringTrackGeo = new THREE.TorusGeometry(L.rSaw * 0.56, 0.0055 * S, 8, 20);
    for (const sx of [-1, 1]) {
        const ringTrack = makeMesh(`saw_glow_ring_${sx > 0 ? 'l' : 'r'}`, ringTrackGeo, matGem, false);
        ringTrack.rotation.y = Math.PI * 0.5;
        ringTrack.position.set(sx * 0.012 * S, 0, 0);
        sawPivot.add(ringTrack);
    }
    ringTrackGeo.dispose();

    // 10. Central Gyro Energy Core (core_pivot) nested cleanly at saw rotor center
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, sawCenterY, sawCenterZ], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 24, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    gemGeo.scale(1.25, 1.0, 1.0);
    corePivot.add(makeMesh('boomerang_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 11. Recessed thermal vent panels & glowing rune inserts on both +X and -X upper wing faces
    const ventPositions = [
        [hubY + 0.34 * wLen, hubZ + 0.068 * S],
        [hubY + 0.62 * wLen, hubZ + 0.078 * S]
    ];
    for (const [idx, [vy, vz]] of ventPositions.entries()) {
        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const ventGeo = makeRecessedPanel(0.016 * S, 0.072 * S, 0.044 * S, 0.008 * S, 0.006 * S, 0.002 * S, {
                upAxis: sx > 0 ? '+x' : '-x'
            });
            const ventMesh = makeMesh(`wing_vent_${idx + 1}_${sideTag}`, ventGeo, matCore);
            ventMesh.position.set(sx * (L.spineThickX * 0.5 + 0.008 * S), vy, vz);
            animGroup.add(ventMesh);
            ventGeo.dispose();

            if (roleProfile.enableEnergyCore || nightMode) {
                const runeGeo = makeRoundedBox(0.006 * S, 0.042 * S, 0.018 * S, 0.002 * S, 2, 2.2);
                const runeMesh = makeMesh(`wing_rune_${idx + 1}_${sideTag}`, runeGeo, matGem, false);
                runeMesh.position.set(sx * (L.spineThickX * 0.5 + 0.012 * S), vy, vz);
                animGroup.add(runeMesh);
                runeGeo.dispose();
            }
        }
    }

    // 12. Reinforced brass tip caps on upper wing apex and lower counter-wing tip
    const upperCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spineThickX * 1.18, 0.052 * S, 0.056 * S, 0.012 * S, 2, 2.5), 0.14);
    const upperCap = markNamedPart(makeMesh('wing_upper_tip_cap', upperCapGeo, matGuard));
    upperCap.position.set(0, tipY - 0.022 * S, hubZ + 0.032 * S);
    animGroup.add(upperCap);
    upperCapGeo.dispose();

    const lowerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spineThickX * 1.12, 0.046 * S, 0.052 * S, 0.010 * S, 2, 2.5), 0.14);
    const lowerCap = markNamedPart(makeMesh('wing_lower_tip_cap', lowerCapGeo, matGuard));
    lowerCap.position.set(0, hubY - 0.070 * S, hubZ + 0.94 * cLen);
    animGroup.add(lowerCap);
    lowerCapGeo.dispose();

    // 13. Chunky oversized hardware rivets & hex bolts (1.6x vinyl_chibi scale)
    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    const rivetCoords = [
        [bolsterY + 0.012 * S, 0.038 * S],
        [hubY + 0.048 * S, hubZ - 0.052 * S],
        [hubY - 0.062 * S, hubZ - 0.052 * S],
        [hubY - 0.025 * S, hubZ + 0.36 * cLen]
    ];
    for (const [idx, [ry, rz]] of rivetCoords.entries()) {
        for (const sx of [-1, 1]) {
            const rivX = idx === 0 ? L.guardThickX * 0.50 : (idx < 3 ? (L.hubThickX + 0.012 * S) * 0.50 : L.spineThickX * 0.50);
            const riv = makeMesh(`hardware_rivet_${idx + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBlade);
            riv.position.set(sx * rivX, ry, rz);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 14. Optional Swept Knuckle Guard & Saw Shroud Fin (structural variation)
    if (hasKnuckleGuard) {
        const guardBarGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [0, bolsterY + 0.008 * S, 0.052 * S],
            [0, bolsterY - 0.055 * S, 0.098 * S],
            [0, gripRes.pommelBottomY + 0.062 * S, 0.092 * S],
            [0, gripRes.pommelBottomY + 0.012 * S, 0.022 * S]
        ], [0.016 * S, 0.014 * S, 0.014 * S, 0.016 * S], 14, 8, { profile: 'rect', aspect: 1.2 }), 0.14);
        const guardBar = markNamedPart(makeMesh('boomerang_knuckle_guard', guardBarGeo, matGuard));
        animGroup.add(guardBar);
        guardBarGeo.dispose();

        const shroudArcGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [0, sawCenterY + L.rSaw * 0.82, sawCenterZ - L.rSaw * 0.42],
            [0, sawCenterY + L.rSaw * 0.32, sawCenterZ - L.rSaw * 0.88],
            [0, sawCenterY - L.rSaw * 0.46, sawCenterZ - L.rSaw * 0.82]
        ], [0.020 * S, 0.024 * S, 0.018 * S], 10, 8, { profile: 'd_trim', aspect: 1.3 }), 0.12);
        const shroudArc = markNamedPart(makeMesh('saw_rear_shroud', shroudArcGeo, matCore));
        animGroup.add(shroudArc);
        shroudArcGeo.dispose();
    } else {
        // Lightweight aerodynamic fin stabilizer on blade_only variant
        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.020 * S, -0.045 * S], [0.032 * S, -0.020 * S],
            [0.018 * S, 0.062 * S], [-0.045 * S, 0.032 * S]
        ], L.spineThickX * 0.72, 0.007 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
        const finMesh = markNamedPart(makeMesh('boomerang_aero_fin', finGeo, matGuard));
        finMesh.position.set(0, hubY + 0.020 * S, hubZ - 0.082 * S);
        animGroup.add(finMesh);
        finGeo.dispose();
    }

    // 15. Optional Skinned Pommel Wrist-Lanyard / Tassel (<= 0.16m)
    if (hasWristTassel) {
        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('boomerang_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('boomerang_wrist_tassel', [
            [0, 0, 0], [0.008 * S, -0.065 * S, -0.012 * S], [0.014 * S, -0.135 * S, -0.018 * S]
        ], [0.015 * S, 0.022 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }
    }

    // 16. Standard Weapon Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, hubZ + 0.032 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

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