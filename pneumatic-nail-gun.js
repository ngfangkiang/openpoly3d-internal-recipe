// Asset: pneumatic_nail_gun | Pack: construction | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'pneumatic_nail_gun',
    name: 'Pneumatic Nail Gun',
    pack: 'construction',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'pneumatic_tool', 'construction_kit'],
    sceneTags: ['weapon', 'ranged', 'firearm', 'tool', 'nailgun', 'construction', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 32, azimuthDeg: 42, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'common', options: ['common', 'rare', 'epic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        magazineLength: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.36, step: 0.02 },
        hasAirHoseCoupler: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Chibi Builder Heavy Gun', values: { rarity: 'epic', accentColor: '#00E5FF', magazineLength: 0.28, hasAirHoseCoupler: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Worker Light Bradder', values: { rarity: 'common', accentColor: '', magazineLength: 0.22, hasAirHoseCoupler: true, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Industrial Framer', values: { rarity: 'epic', accentColor: '#FF9E2C', magazineLength: 0.36, hasAirHoseCoupler: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overloaded Arc Framer', values: { rarity: 'epic', accentColor: '#00E5FF', magazineLength: 0.30, hasAirHoseCoupler: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tactical Roof Stapler', values: { rarity: 'rare', accentColor: '#C93B4B', magazineLength: 0.26, hasAirHoseCoupler: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['heavy_construction_mech', 'stylized_tool_chest', 'builder_character_chibi', 'hard_hat_helmet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeFaceted, makeLatheProfile,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'common');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const magazineLength = clamp(options.magazineLength, 0.22, 0.36, 0.28);
    const hasAirHoseCoupler = options.hasAirHoseCoupler !== undefined ? Boolean(options.hasAirHoseCoupler) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, magazineLength, hasAirHoseCoupler, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    // Master Color Palette (60-30-10 Ratio)
    const PALETTES = {
        common: { primary: '#E2C285', trim: '#525964', hardware: '#B8C4D0', grip: '#3A414A', glow: '#FF9E2C' }, // Industrial Yellow
        rare: { primary: '#3B8C5A', trim: '#2E333B', hardware: '#B8C4D0', grip: '#1F232B', glow: '#56A846' },    // Ranger Green
        epic: { primary: '#C93B4B', trim: '#1F232B', hardware: '#D4A24C', grip: '#1A1D24', glow: '#00E5FF' }     // Hazard Red & Gilded Brass
    };
    const pal = PALETTES[rarity] || PALETTES.common;
    const glowHex = resolveHex(accentColor, pal.glow);

    // Layout configuration
    const L = strictLayout({
        S,
        gripLen: 0.14 * S,
        gripR: 0.026 * S,
        receiverW: 0.08 * S,
        receiverH: 0.13 * S,
        receiverL: 0.18 * S,
        magLen: magazineLength * S,
        magW: 0.024 * S,
        magD: 0.08 * S,
        nozzleL: 0.065 * S,
        nozzleR: 0.016 * S
    });

    // Materials Configuration with precise roughness spread (>= 0.22 spread)
    const matPrimary = makeMat('mat_nail_primary', 'primary_surface', { color: pal.primary, roughness: 0.35, metalness: 0.08 }); // Tough Chibi Plastic Gloss/Vinyl
    const matTrim = makeMat('mat_nail_trim', 'secondary_trim', { color: pal.trim, roughness: 0.50, metalness: 0.02 });
    const matHardware = makeMat('mat_nail_hardware', 'metal_hardware', { color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 }); // Brushed Steel
    const matGrip = makeMat('mat_nail_grip', 'secondary_trim', { color: pal.grip, roughness: 0.82, metalness: 0.02, microKind: 'rubber' }); // Knurled rubber grip
    const matEmissive = makeMat('mat_nail_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.2,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.2,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.common;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_nail_primary) matByName.mat_nail_primary.color.set(p.primary);
        if (matByName.mat_nail_trim) matByName.mat_nail_trim.color.set(p.trim);
        if (matByName.mat_nail_grip) matByName.mat_nail_grip.color.set(p.grip);
        if (matByName.mat_nail_glow) {
            matByName.mat_nail_glow.color.set(g);
            setDayEmissive(matByName.mat_nail_glow, g, 0.2);
            setNightEmissive(matByName.mat_nail_glow, g, 1.5);
        }
    });

    // 1. Grip & Trigger (Lock Grip center strictly at [0, 0, 0])
    // The main handle slopes down slightly, pointing towards -Y / -Z direction
    const gripPivot = makeOffsetGroup(animGroup, 'grip_base_pivot', { rot: [-0.15, 0, 0], pos: [0, 0, 0] });
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matHardware, gem: matEmissive }, {
        scale: S, length: L.gripLen, radius: L.gripR, wrapStyle: 'knurled_tactical'
    });
    // Re-align group so hilt center is at [0, 0, 0]
    gripRes.group.position.set(0, -L.gripLen * 0.5, 0);
    gripPivot.add(markNamedPart(gripRes.group));

    // Handle end collar (Pneumatic air inlet adapter at the bottom of the handle)
    const baseCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.02 * S, 0.045 * S, 0.008 * S, 2, 2.5));
    const baseCollar = makeMesh('grip_base_collar', baseCollarGeo, matTrim);
    baseCollar.position.set(0, -L.gripLen * 0.5 + gripRes.pommelBottomY, 0);
    gripPivot.add(baseCollar);
    baseCollarGeo.dispose();

    if (hasAirHoseCoupler) {
        // Brass/steel quick connect coupling socket
        const couplerPairs = [
            [0, 0], [0.010 * S, 0], [0.010 * S, 0.012 * S], [0.007 * S, 0.015 * S],
            [0.007 * S, 0.025 * S], [0.009 * S, 0.028 * S], [0.009 * S, 0.038 * S],
            [0.006 * S, 0.042 * S], [0, 0.042 * S]
        ];
        const couplerGeo = bakeConvexEdgeHighlight(makeLatheProfile(couplerPairs, 12));
        const coupler = makeMesh('pneumatic_air_coupler', couplerGeo, matHardware);
        // Points downwards and slightly backwards from the base
        coupler.position.set(0, -L.gripLen * 0.5 + gripRes.pommelBottomY - 0.01 * S, -0.01 * S);
        coupler.rotation.x = Math.PI * 0.85; // Angle downwards
        gripPivot.add(coupler);
        couplerGeo.dispose();
    }

    // Trigger assembly
    const triggerGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.01 * S, 0.04 * S], [0.035 * S, 0.04 * S], [0.035 * S, -0.01 * S], [0.005 * S, -0.03 * S], [0.005 * S, -0.015 * S]
    ], 0.02 * S, 0.004 * S, { axis: 'x' }));
    const triggerGuard = makeMesh('nail_gun_trigger_guard', triggerGuardGeo, matTrim);
    triggerGuard.position.set(0, L.gripLen * 0.5 - 0.02 * S, 0.02 * S);
    gripPivot.add(triggerGuard);
    triggerGuardGeo.dispose();

    const triggerPivot = mountPivotAtLocal('trigger_pivot', gripPivot, [0, L.gripLen * 0.5, 0.025 * S], {
        role: 'trigger', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-15, 0] }
    });
    const triggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.03 * S, 0.018 * S, 0.004 * S, 2));
    const triggerMesh = makeMesh('trigger_lever', triggerGeo, matHardware);
    triggerMesh.position.set(0, -0.015 * S, -0.005 * S);
    triggerPivot.add(triggerMesh);
    triggerGeo.dispose();


    // 2. Receiver (Perumah Utama Senapang Paku di bahagian atas handle)
    const receiverY = L.gripLen * 0.5;
    const receiverPivot = makeOffsetGroup(animGroup, 'receiver_pivot', { rot: [0, 0, 0], pos: [0, receiverY, 0] });

    // Cylinder cap/back cover
    const cylinderGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.042 * S, 0.02 * S], [0.045 * S, 0.035 * S],
        [0.045 * S, 0.08 * S], [0.038 * S, 0.11 * S], [0.015 * S, 0.12 * S], [0, 0.12 * S]
    ], 16));
    const cylinder = makeMesh('pneumatic_cylinder_chamber', cylinderGeo, matPrimary);
    cylinder.position.set(0, 0.01 * S, -0.03 * S);
    cylinder.rotation.x = Math.PI * 0.5; // aligned along Z axis (pointing backward)
    receiverPivot.add(cylinder);
    cylinderGeo.dispose();

    // Valve cap / rear shroud with bolts
    const rearShroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW * 1.05, L.receiverW * 1.05, 0.04 * S, 0.01 * S, 2));
    const rearShroud = makeMesh('cylinder_rear_shroud', rearShroudGeo, matTrim);
    rearShroud.position.set(0, 0.01 * S, -0.045 * S);
    receiverPivot.add(rearShroud);
    rearShroudGeo.dispose();

    // 4 Heavy Chibi corner bolts on the rear valve shroud
    const boltGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.008 * S, 6);
    const boltsGroup = makeGroup('shroud_bolts');
    boltsGroup.position.set(0, 0.01 * S, -0.065 * S);
    boltsGroup.rotation.x = Math.PI * 0.5;
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const bolt = makeMesh(`bolt_${sx}_${sy}`, boltGeo, matHardware);
            bolt.position.set(sx * 0.028 * S, 0, sy * 0.028 * S);
            boltsGroup.add(bolt);
        }
    }
    receiverPivot.add(boltsGroup);
    boltGeo.dispose();


    // 3. Nose & Muzzle Safety Contact Arm (Safety tip sedia ada di muncung hadapan senapang)
    // Recoil slide setup (Mekanisme pelocok pendorong yang bergerak ke belakang)
    const slidePivot = mountPivotAtLocal('recoil_slide_pivot', receiverPivot, [0, 0.01 * S, 0.09 * S], {
        role: 'recoil_slide', kind: 'prismatic_slide', order: 'XYZ', slideAxis: [0, 0, -1], limitsMeters: { z: [-0.022 * S, 0] }
    });

    const contactArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.01 * S, 0.0], [0.01 * S, 0.0], [0.008 * S, 0.09 * S], [-0.008 * S, 0.09 * S]
    ], 0.015 * S, 0.003 * S, { axis: 'y' }));
    const contactArm = makeMesh('safety_contact_arm', contactArmGeo, matHardware);
    contactArm.position.set(0, -0.012 * S, 0.01 * S);
    slidePivot.add(contactArm);
    contactArmGeo.dispose();

    // Outer Nozzle / Safety Nosepiece
    const noseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.nozzleR * 1.3, 0], [L.nozzleR, 0.02 * S], [L.nozzleR * 0.7, L.nozzleL], [0, L.nozzleL]
    ], 12));
    const noseMesh = makeMesh('safety_nose_nozzle', noseGeo, matHardware);
    noseMesh.position.set(0, 0.01 * S, 0.07 * S);
    noseMesh.rotation.x = Math.PI * 0.5; // pointing +Z forwards
    receiverPivot.add(noseMesh);
    noseGeo.dispose();


    // 4. Nail Magazine & Reload Feeder (Bersudut condong ke belakang)
    const magAngle = -Math.PI * 0.18; // 32 degrees angled nail magazine
    const magPivot = makeOffsetGroup(receiverPivot, 'magazine_offset_pivot', { rot: [magAngle, 0, 0], pos: [0, -0.01 * S, 0.05 * S] });

    // Outer Magazine casing
    const magBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.magW, L.magLen, L.magD, 0.006 * S, 2));
    const magCasing = makeMesh('nail_magazine_casing', magBoxGeo, matPrimary);
    magCasing.position.set(0, -L.magLen * 0.45, -L.magD * 0.35);
    magPivot.add(magCasing);
    magBoxGeo.dispose();

    // Recessed contrast window detailing
    const panelGeo = makeRecessedPanel(0.006 * S, L.magLen * 0.72, L.magD * 0.45, 0.005 * S, 0.005 * S, 0.002 * S, { upAxis: '+y' });
    const subPanelL = makeMesh('mag_panel_l', panelGeo, matTrim);
    subPanelL.position.set(L.magW * 0.51, -L.magLen * 0.45, -L.magD * 0.35);
    magPivot.add(subPanelL);
    const subPanelR = makeMesh('mag_panel_r', panelGeo, matTrim);
    subPanelR.position.set(-L.magW * 0.51, -L.magLen * 0.45, -L.magD * 0.35);
    magPivot.add(subPanelR);
    panelGeo.dispose();

    // Magazine reloading pusher handle (Boleh lungsur)
    const pusherPivot = mountPivotAtLocal('magazine_pusher_pivot', magPivot, [0, -L.magLen * 0.8, -L.magD * 0.72], {
        role: 'reloader', kind: 'prismatic_slide', order: 'XYZ', slideAxis: [0, 1, 0], limitsMeters: { y: [0, L.magLen * 0.65] }
    });
    const pusherGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.magW * 1.5, 0.02 * S, 0.025 * S, 0.004 * S, 2));
    const pusher = makeMesh('magazine_pusher', pusherGeo, matTrim);
    pusherPivot.add(pusher);
    pusherGeo.dispose();

    // Visible nail strip inside the magazine bay (Industrial golden copper/steel nails)
    const nailStripGroup = makeGroup('visible_nails_strip');
    const nailGeo = new THREE.CylinderGeometry(0.003 * S, 0.003 * S, 0.05 * S, 5);
    const nailHeadGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.004 * S, 5);
    for (let i = 0; i < 7; i++) {
        const nail = makeMesh(`nail_pin_${i}`, nailGeo, matHardware);
        nail.position.set(0, -i * 0.015 * S - 0.02 * S, 0.012 * S);
        const head = makeMesh(`nail_head_${i}`, nailHeadGeo, matHardware);
        head.position.set(0, -i * 0.015 * S - 0.02 * S, 0.038 * S);
        head.rotation.x = Math.PI * 0.5;
        nailStripGroup.add(nail);
        nailStripGroup.add(head);
    }
    nailStripGroup.position.set(0, -L.magLen * 0.15, -L.magD * 0.35);
    magPivot.add(nailStripGroup);
    nailGeo.dispose();
    nailHeadGeo.dispose();


    // 5. Decals, Gauges & Aesthetic Polish (Vinyl Chibi Detailing)
    // Analog pressure gauge decal on the left of the cylinder
    const gaugeMat = makeCanvasDecal('mat_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#111';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.fill();

        // Pressure ticks
        ctx2d.strokeStyle = '#222';
        ctx2d.lineWidth = 4;
        for (let i = 0; i < 12; i++) {
            const angle = -Math.PI * 0.2 + (i / 11) * Math.PI * 1.4;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(angle) * w * 0.36, h * 0.5 + Math.sin(angle) * h * 0.36);
            ctx2d.lineTo(w * 0.5 + Math.cos(angle) * w * 0.42, h * 0.5 + Math.sin(angle) * h * 0.42);
            ctx2d.stroke();
        }

        // Red hazard zone
        ctx2d.strokeStyle = pal.primary;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, Math.PI * 0.8, Math.PI * 1.2);
        ctx2d.stroke();

        // Arrow Pointer needle
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.5 + Math.cos(Math.PI * 0.4) * w * 0.32, h * 0.5 + Math.sin(Math.PI * 0.4) * w * 0.32);
        ctx2d.stroke();

        // Center hub rivet
        ctx2d.fillStyle = '#525964';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.08, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 128, height: 128, roughness: 0.16, metalness: 0.1, clipCircle: true });

    // Mount gauge on the left flank of the receiver housing
    const leftSideFlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.05 * S, 0.05 * S, 0.01 * S, 2));
    const leftSideFlat = makeMesh('receiver_left_plate', leftSideFlatGeo, matTrim);
    leftSideFlat.position.set(-L.receiverW * 0.46, 0.015 * S, 0);
    receiverPivot.add(leftSideFlat);
    leftSideFlatGeo.dispose();

    mountSurfaceDecal('pressure_gauge_decal', leftSideFlat, gaugeMat, [0.036 * S, 0.036 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, shape: 'circle', parent: receiverPivot
    });

    // Warning / Brand Stripe decal on the right flank
    const warningStripeMat = makeCanvasDecal('mat_warning_stripe', (ctx2d, w, h) => {
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#000';
        ctx2d.lineWidth = 6;
        // Hazard industrial stripes
        for (let i = 0; i < 16; i += 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 32, 0);
            ctx2d.lineTo(i * 32 + 32, h);
            ctx2d.lineTo(i * 32 + 64, h);
            ctx2d.lineTo(i * 32 + 32, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
    }, { width: 256, height: 64, roughness: 0.4, metalness: 0.1 });

    const rightSideFlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.03 * S, 0.09 * S, 0.006 * S, 2));
    const rightSideFlat = makeMesh('receiver_right_plate', rightSideFlatGeo, matTrim);
    rightSideFlat.position.set(L.receiverW * 0.46, 0.015 * S, 0);
    receiverPivot.add(rightSideFlat);
    rightSideFlatGeo.dispose();

    mountSurfaceDecal('hazard_warning_stripe', rightSideFlat, warningStripeMat, [0.076 * S, 0.024 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: receiverPivot
    });

    // Core energy indicator (Glowing pneumatic chamber vent line)
    const energyRingGeo = new THREE.TorusGeometry(0.028 * S, 0.006 * S, 6, 16);
    const energyRing = makeMesh('chamber_energy_glow_vent', energyRingGeo, matEmissive);
    energyRing.position.set(0, 0.01 * S, 0.032 * S);
    receiverPivot.add(energyRing);
    energyRingGeo.dispose();


    // 6. Sockets & Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, -0.06 * S, -0.08 * S], [0, 0, 0], { provides: 'weapon_ranged' });
    // Muzzle FX is oriented outwards in +Z axis
    addSocket('muzzle_fx', animGroup, [0, 0.01 * S, 0.07 * S + L.nozzleL], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_spark'] });

    // Main weapon box colliders
    addAutoCollider(animGroup, { name: 'col_nail_gun_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}