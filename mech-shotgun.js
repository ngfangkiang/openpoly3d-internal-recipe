// Asset: mech_shotgun | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'mech_shotgun',
    name: 'Tactical Mech Shotgun',
    pack: 'mecha_kaiju',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'mechanical_piston', 'recoil_slide'],
    sceneTags: ['weapon', 'shotgun', 'firearm', 'mecha', 'scifi', 'tactical_armor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.76, min: 0.56, max: 0.96, step: 0.08 },
        hasMissilePod: { type: 'boolean', group: 'structure', default: true },
        hasUnderbarrelPiston: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Scifi Heavy Shotgun', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.76, hasMissilePod: true, hasUnderbarrelPiston: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tactical Breacher', values: { rarity: 'rare', accentColor: '', barrelLength: 0.56, hasMissilePod: false, hasUnderbarrelPiston: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Dreadnought Cannons', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.96, hasMissilePod: true, hasUnderbarrelPiston: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Hyperion Energized Breacher', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.80, hasMissilePod: true, hasUnderbarrelPiston: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stealth Marauder', values: { rarity: 'epic', accentColor: '#FF3B6B', barrelLength: 0.68, hasMissilePod: false, hasUnderbarrelPiston: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ace_gundam_titan', 'hyperion_missile_pod', 'mecha_laser_sword', 'gundam_cockpit_rig'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.56, 0.96, 0.76);
    const hasMissilePod = options.hasMissilePod !== undefined ? Boolean(options.hasMissilePod) : true;
    const hasUnderbarrelPiston = options.hasUnderbarrelPiston !== undefined ? Boolean(options.hasUnderbarrelPiston) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, hasMissilePod, hasUnderbarrelPiston, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { primary: '#4A525A', frame: '#2E3338', metal: '#7F8C8D', grip: '#1F2421', glowing: '#2F6FD6' },
        epic: { primary: '#3A4B5C', frame: '#1E252D', metal: '#9EADB8', grip: '#1A1D20', glowing: '#00E5FF' },
        legendary: { primary: '#D35400', frame: '#2C3E50', metal: '#BDC3C7', grip: '#1C2833', glowing: '#F1C40F' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glowing);

    const L = strictLayout({
        S, gripLen: 0.24 * S, gripR: 0.028 * S,
        recW: 0.15 * S, recH: 0.18 * S, recL: 0.38 * S,
        barLen: barrelLength * S, barR: 0.042 * S, shroudW: 0.165 * S
    });

    // materials
    const matPrimary = makeMat('mat_wpn_primary', 'primary_surface', { color: pal.primary, roughness: 0.28, metalness: 0.12, microKind: 'panel_lines' });
    const matFrame = makeMat('mat_wpn_frame', 'secondary_trim', { color: pal.frame, roughness: 0.32, metalness: 0.50, microKind: 'rubber' });
    const matMetal = makeMat('mat_wpn_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', { color: pal.grip, roughness: 0.76, metalness: 0.02, microKind: 'knurled_grip' });
    const matGlow = makeMat('mat_wpn_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.6 : 0.4,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.4, nightEmissive: glowHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glowing);
        if (matByName.mat_wpn_primary) matByName.mat_wpn_primary.color.set(p.primary);
        if (matByName.mat_wpn_frame) matByName.mat_wpn_frame.color.set(p.frame);
        if (matByName.mat_wpn_metal) matByName.mat_wpn_metal.color.set(p.metal);
        if (matByName.mat_wpn_glow) {
            matByName.mat_wpn_glow.color.set(g);
            setDayEmissive(matByName.mat_wpn_glow, g, 0.4);
            setNightEmissive(matByName.mat_wpn_glow, g, 1.6);
        }
    });

    // 1. Grip assembly at [0,0,0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matMetal, gem: matGlow }, {
        scale: S, length: L.gripLen, radius: L.gripR, wrapStyle: 'knurled_tactical'
    });
    // Align weapon base grid
    animGroup.add(markNamedPart(gripRes.group));

    // Receiver (Y above grip top)
    const recY = gripRes.topY + 0.04 * S;
    const receiverOffset = makeOffsetGroup(animGroup, 'receiver_offset', { rot: [0, 0, 0], pos: [0, recY, -0.06 * S] });
    
    // Receiver housing box (Big Mass)
    const recGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recH, L.recL, 0.016 * S, 2, 2.5));
    const receiverMesh = markNamedPart(makeMesh('weapon_receiver', recGeo, matPrimary));
    receiverOffset.add(receiverMesh);
    recGeo.dispose();

    // Secondary structural panels with panel lines / bolts
    const panelLGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.012 * S, L.recH * 0.72, L.recL * 0.68, 0.008 * S, 0.004 * S, 0.004 * S, { face: '+x' }));
    const panelL = makeMesh('panel_left', panelLGeo, matFrame);
    panelL.position.set(L.recW * 0.501, 0, 0);
    receiverOffset.add(panelL);
    panelLGeo.dispose();

    const panelRGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.012 * S, L.recH * 0.72, L.recL * 0.68, 0.008 * S, 0.004 * S, 0.004 * S, { face: '-x' }));
    const panelR = makeMesh('panel_right', panelRGeo, matFrame);
    panelR.position.set(-L.recW * 0.501, 0, 0);
    receiverOffset.add(panelR);
    panelRGeo.dispose();

    // Ammo Decal
    const ammoDecal = makeCanvasDecal('mat_ammo_indicator', (ctx, w, h) => {
        ctx.fillStyle = '#111';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 36px monospace';
        ctx.fillText('AMMO: 08', 20, h * 0.45, w - 40);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        // Stylized progress steps
        for (let i = 0; i < 8; i++) {
            ctx.fillStyle = i < 6 ? glowHex : '#333';
            ctx.fillRect(20 + i * 26, h * 0.6, 18, 40);
        }
    }, { width: 256, height: 256, roughness: 0.3, metalness: 0.1 });
    mountSurfaceDecal('indicator_left', panelL, ammoDecal, [0.15 * S, 0.08 * S], { face: '+x', surfaceOffset: 0.002 * S, parent: receiverOffset });

    // 2. Heavy Breacher Barrels & Shroud extending forward along +Z
    const shroudZ = L.recL * 0.5 + 0.14 * S;
    const barrelZ = shroudZ + L.barLen * 0.5;

    // Double barrels side-by-side
    const barrelY = 0.02 * S;
    const barrelSpacing = 0.038 * S;
    
    const barrelTubeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barR * 1.8, L.barR * 1.8, L.barLen, L.barR * 0.9, 3, 2.5));
    for (const sx of [-1, 1]) {
        const barrel = makeMesh(`barrel_${sx > 0 ? 'l' : 'r'}`, barrelTubeGeo, matMetal);
        barrel.position.set(sx * barrelSpacing, recY + barrelY, barrelZ);
        animGroup.add(barrel);
    }
    barrelTubeGeo.dispose();

    // Muzzle brake tip at max Z
    const muzzleBrakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 1.08, L.recH * 0.62, 0.08 * S, 0.012 * S, 2, 2.5));
    const muzzleBrake = makeMesh('muzzle_brake', muzzleBrakeGeo, matFrame);
    muzzleBrake.position.set(0, recY + barrelY, shroudZ + L.barLen + 0.03 * S);
    animGroup.add(muzzleBrake);
    muzzleBrakeGeo.dispose();

    // Shroud covering base of barrels
    const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW, L.recH * 0.92, 0.28 * S, 0.018 * S, 2, 2.5));
    const shroud = makeMesh('barrel_shroud', shroudGeo, matPrimary);
    shroud.position.set(0, recY, shroudZ - 0.04 * S);
    animGroup.add(shroud);
    shroudGeo.dispose();

    // Ventilated slot vents on shroud (Tertiary details)
    const slotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.05 * S, 0.06 * S, 0.004 * S, 2, 2.5));
    for (const sz of [-1, 0, 1]) {
        for (const sx of [-1, 1]) {
            const slot = makeMesh(`shroud_vent_${sx > 0 ? 'l' : 'r'}_${sz}`, slotGeo, matGlow);
            slot.position.set(sx * (L.shroudW * 0.502), recY + 0.01 * S, shroudZ - 0.04 * S + sz * 0.08 * S);
            animGroup.add(slot);
        }
    }
    slotGeo.dispose();

    // 3. Recoil system / Prismatic slide under receiver
    const recoilSlidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', receiverOffset, [0, -0.065 * S, 0.02 * S], {
        role: 'recoil_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
        limitsMeters: { z: [-0.08 * S, 0] }
    }));

    // Slide handle (pump grip)
    const pumpGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 1.15, 0.07 * S, 0.16 * S, 0.015 * S, 2, 2.5));
    const pumpMesh = makeMesh('pump_slide_grip', pumpGeo, matGrip);
    recoilSlidePivot.add(pumpMesh);
    pumpGeo.dispose();

    // Piston shafts connecting pump grip forward (optional structure)
    if (hasUnderbarrelPiston) {
        const pistonBarGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, L.barLen * 0.8, 8, 1);
        pistonBarGeo.rotateX(Math.PI / 2);
        const piston = makeMesh('piston_arm', bakeConvexEdgeHighlight(pistonBarGeo), matMetal);
        piston.position.set(0, -0.018 * S, L.barLen * 0.4);
        recoilSlidePivot.add(piston);
        pistonBarGeo.dispose();
    }

    // 4. Heavy Mech Missile Pod Attachment
    if (hasMissilePod) {
        const podOffset = makeOffsetGroup(receiverOffset, 'pod_mount', { rot: [0, 0, 0], pos: [0, L.recH * 0.54, -0.04 * S] });
        
        // Quad missile cluster block
        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.88, 0.08 * S, 0.18 * S, 0.01 * S, 2, 2.5));
        const podBody = makeMesh('tactical_missile_pod', podGeo, matPrimary);
        podOffset.add(podBody);
        podGeo.dispose();

        // 4 Circular launcher bays
        const launcherBayGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.02 * S, 8, 1);
        launcherBayGeo.rotateX(Math.PI / 2);
        const bayResGeo = bakeConvexEdgeHighlight(launcherBayGeo);
        for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
                const bay = makeMesh(`launcher_bay_${sx > 0 ? 'r' : 'l'}_${sy > 0 ? 't' : 'b'}`, bayResGeo, matFrame);
                bay.position.set(sx * 0.028 * S, sy * 0.022 * S, 0.091 * S);
                podOffset.add(bay);

                // Internal warheads
                const warheadGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
                const warhead = makeMesh(`missile_warhead_${sx > 0 ? 'r' : 'l'}_${sy > 0 ? 't' : 'b'}`, warheadGeo, matGlow);
                warhead.position.set(sx * 0.028 * S, sy * 0.022 * S, 0.098 * S);
                podOffset.add(warhead);
                warheadGeo.dispose();
            }
        }
        bayResGeo.dispose();
    }

    // Sockets & Colliders matching industrial requirements
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, recY - 0.065 * S, shroudZ - 0.02 * S], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, recY + barrelY, shroudZ + L.barLen + 0.075 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_mech_shotgun_body', type: 'box', axis: 'z', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}