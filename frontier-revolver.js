// Asset: frontier_revolver | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi six-shooter revolver with revolving cylinder, hinged hammer/trigger & ejector slide.

export const meta = {
    id: 'frontier_revolver',
    name: 'Frontier Six-Shooter Revolver',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'revolving_cylinder', 'hammer_action'],
    sceneTags: ['weapon', 'revolver', 'pistol', 'firearm', 'wild_west', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'blued_steel', options: ['blued_steel', 'brass_marshal', 'obsidian_outlaw'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.26, min: 0.16, max: 0.36, step: 0.05 },
        cylinderSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.07 },
        hasScopeAndComp: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Blued Frontier Peacemaker', values: { finish: 'blued_steel', accentColor: '', barrelLength: 0.26, cylinderSize: 1.0, hasScopeAndComp: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Snub-Nose Detective', values: { finish: 'obsidian_outlaw', accentColor: '', barrelLength: 0.16, cylinderSize: 0.88, hasScopeAndComp: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Marshal Long-Barrel', values: { finish: 'brass_marshal', accentColor: '', barrelLength: 0.36, cylinderSize: 1.16, hasScopeAndComp: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember Night-Sight', values: { finish: 'obsidian_outlaw', accentColor: '#FF9E2C', barrelLength: 0.26, cylinderSize: 1.07, hasScopeAndComp: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Brass Magnum', values: { finish: 'brass_marshal', accentColor: '#00E5FF', barrelLength: 0.21, cylinderSize: 1.16, hasScopeAndComp: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cowboy_sheriff_hat', 'brass_revolver_cartridge', 'western_leather_holster', 'saloon_bounty_board'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeTaperedTube, makeRecessedPanel, makeCogPoints,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['blued_steel', 'brass_marshal', 'obsidian_outlaw'], 'blued_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.16, 0.36, 0.26);
    const cylinderSize = clamp(options.cylinderSize, 0.88, 1.16, 1.0);
    const hasScopeAndComp = Boolean(options.hasScopeAndComp);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, barrelLength, cylinderSize, hasScopeAndComp, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: finish === 'brass_marshal' ? 'legendary' : 'rare' });

    const PALETTES = {
        blued_steel: { barrel: '#6E7C8E', frame: '#3C4654', brass: '#D4A24C', dark: '#242932', wood: '#8B5630', glow: '#38E87B' },
        brass_marshal: { barrel: '#C8CFD8', frame: '#B8893C', brass: '#E2B65A', dark: '#2E2B28', wood: '#6E3B20', glow: '#FF9E2C' },
        obsidian_outlaw: { barrel: '#454C58', frame: '#2A2F38', brass: '#B68A44', dark: '#1A1D24', wood: '#4A2E1E', glow: '#FF5252' }
    };
    const pal = PALETTES[finish] || PALETTES.blued_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rCyl = 0.036 * S * cylinderSize;
    const cylLen = 0.082 * S * cylinderSize;
    const cylCenterZ = 0.098 * S;
    const cylCenterY = 0.102 * S;
    const cylRearZ = cylCenterZ - cylLen * 0.5;
    const cylFrontZ = cylCenterZ + cylLen * 0.5;
    const rChamberRing = rCyl * 0.54;
    const barrelY = cylCenterY + rChamberRing;
    const rBarrel = 0.022 * S;
    const barrelStartZ = cylFrontZ + 0.016 * S;
    const barrelEndZ = barrelStartZ + barrelLength * S;
    const compLen = hasScopeAndComp ? 0.052 * S : 0;
    const muzzleZ = barrelEndZ + compLen;

    const L = strictLayout({
        S,
        frameThickX: 0.044 * S,
        gripThickX: 0.048 * S,
        rCyl,
        cylLen,
        cylCenterZ,
        cylCenterY,
        cylRearZ,
        cylFrontZ,
        rChamberRing,
        rChamber: rCyl * 0.25,
        frameTopY: cylCenterY + rCyl + 0.024 * S,
        frameBotY: cylCenterY - rCyl - 0.022 * S,
        barrelY,
        rBarrel,
        barrelStartZ,
        barrelLen: barrelLength * S,
        barrelEndZ,
        compLen,
        muzzleZ,
        hammerPivotY: cylCenterY + rCyl * 0.35,
        hammerPivotZ: cylRearZ - 0.024 * S,
        triggerPivotY: cylCenterY - rCyl - 0.018 * S,
        triggerPivotZ: cylRearZ + 0.012 * S
    });

    const matBarrel = makeMat('mat_rev_barrel', 'metal_hardware', { color: pal.barrel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matFrame = makeMat('mat_rev_frame', 'primary_surface', { color: pal.frame, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.84 });
    const matBrass = makeMat('mat_rev_brass', 'secondary_trim', { color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.90 });
    const matDark = makeMat('mat_rev_dark', 'metal_hardware', { color: pal.dark, roughness: 0.52, metalness: 0.42, hdrMetalness: 0.72 });
    const matWood = makeMat('mat_rev_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.04, microKind: 'wood' });
    const matGlass = makeMat('mat_rev_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false });
    const matSight = makeMat('mat_rev_sight', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.blued_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rev_barrel) matByName.mat_rev_barrel.color.set(p.barrel);
        if (matByName.mat_rev_frame) matByName.mat_rev_frame.color.set(p.frame);
        if (matByName.mat_rev_brass) matByName.mat_rev_brass.color.set(p.brass);
        if (matByName.mat_rev_wood) matByName.mat_rev_wood.color.set(p.wood);
        if (matByName.mat_rev_sight) {
            matByName.mat_rev_sight.color.set(g);
            setDayEmissive(matByName.mat_rev_sight, g, 0.28);
            setNightEmissive(matByName.mat_rev_sight, g, 1.55);
        }
    });

    // 1. Main Receiver Frame with True Cylinder Window Cutout
    const winPadZ = 0.004 * S;
    const winPadY = 0.005 * S;
    const frameOuter = [
        [L.cylRearZ - 0.036 * S, L.frameTopY - 0.008 * S],
        [L.cylRearZ - 0.018 * S, L.frameTopY],
        [L.cylFrontZ + 0.022 * S, L.frameTopY],
        [L.cylFrontZ + 0.028 * S, L.barrelY + L.rBarrel * 0.65],
        [L.cylFrontZ + 0.028 * S, L.frameBotY + 0.008 * S],
        [L.cylFrontZ + 0.014 * S, L.frameBotY],
        [L.cylRearZ - 0.010 * S, L.frameBotY - 0.004 * S],
        [L.cylRearZ - 0.036 * S, L.frameBotY + 0.006 * S],
        [L.cylRearZ - 0.056 * S, L.cylCenterY - 0.018 * S],
        [L.cylRearZ - 0.052 * S, L.cylCenterY + 0.020 * S]
    ];
    const cylWindow = [
        [L.cylRearZ - winPadZ, L.cylCenterY - L.rCyl - winPadY],
        [L.cylFrontZ + winPadZ, L.cylCenterY - L.rCyl - winPadY],
        [L.cylFrontZ + winPadZ, L.cylCenterY + L.rCyl + winPadY],
        [L.cylRearZ - winPadZ, L.cylCenterY + L.rCyl + winPadY]
    ];
    const frameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frameOuter, L.frameThickX, 0.006 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2, holes: [cylWindow]
    }), 0.13);
    const frameMesh = markNamedPart(makeMesh('revolver_frame', frameGeo, matFrame));
    animGroup.add(frameMesh);
    frameGeo.dispose();

    // Recessed Sideplates & Engraved Marshal Crest Decals (+X / -X)
    const sidePlateGeoL = makeRecessedPanel(0.010 * S, 0.048 * S, 0.052 * S, 0.006 * S, 0.004 * S, 0.002 * S, { upAxis: '+x' });
    const sidePlateL = markNamedPart(makeMesh('frame_sideplate_l', sidePlateGeoL, matBrass));
    sidePlateL.position.set(L.frameThickX * 0.5 + 0.002 * S, L.cylCenterY - 0.014 * S, L.cylRearZ - 0.020 * S);
    animGroup.add(sidePlateL);
    sidePlateGeoL.dispose();

    const sidePlateGeoR = makeRecessedPanel(0.010 * S, 0.048 * S, 0.052 * S, 0.006 * S, 0.004 * S, 0.002 * S, { upAxis: '-x' });
    const sidePlateR = markNamedPart(makeMesh('frame_sideplate_r', sidePlateGeoR, matBrass));
    sidePlateR.position.set(-L.frameThickX * 0.5 - 0.002 * S, L.cylCenterY - 0.014 * S, L.cylRearZ - 0.020 * S);
    animGroup.add(sidePlateR);
    sidePlateGeoR.dispose();

    const crestMat = makeCanvasDecal('mat_rev_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.frame;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        for (let i = 0; i < 12; i++) {
            const r = i % 2 === 0 ? w * 0.32 : w * 0.14;
            const a = (i * Math.PI) / 6 - Math.PI * 0.5;
            const px = w * 0.5 + Math.cos(a) * r;
            const py = h * 0.5 + Math.sin(a) * r;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.42 });
    mountSurfaceDecal('frame_crest_l', sidePlateL, crestMat, [0.032 * S, 0.032 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('frame_crest_r', sidePlateR, crestMat, [0.032 * S, 0.032 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Rear Iron Sight Notch + Twin Night-Sight Dots (Back 3/4 Polish)
    const rearSightBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.014 * S, 0.022 * S, 0.003 * S, 2, 2.5));
    const rearSight = markNamedPart(makeMesh('revolver_rear_sight', rearSightBaseGeo, matDark));
    rearSight.position.set(0, L.frameTopY + 0.004 * S, L.cylRearZ - 0.012 * S);
    animGroup.add(rearSight);
    rearSightBaseGeo.dispose();

    const sightDotGeo = new THREE.SphereGeometry(0.0034 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const ear = makeMesh(`rear_sight_ear_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.009 * S, 0.012 * S, 0.016 * S, 0.0025 * S, 2, 2.5), matFrame);
        ear.position.set(sx * 0.010 * S, L.frameTopY + 0.012 * S, L.cylRearZ - 0.012 * S);
        animGroup.add(ear);
        const dot = makeMesh(`rear_sight_dot_${sx > 0 ? 'l' : 'r'}`, sightDotGeo, matSight, false);
        dot.position.set(sx * 0.010 * S, L.frameTopY + 0.013 * S, L.cylRearZ - 0.020 * S);
        animGroup.add(dot);
    }

    // 2. Ergonomic Curved Grip centered at [0, 0, 0] + Walnut Scales & Brass Buttcap
    const gripSpinePts = [
        [-0.080 * S, -0.068 * S],
        [-0.022 * S, -0.072 * S],
        [0.016 * S, -0.016 * S],
        [0.044 * S, 0.048 * S],
        [0.056 * S, 0.078 * S],
        [0.004 * S, 0.088 * S],
        [-0.020 * S, 0.046 * S],
        [-0.046 * S, -0.008 * S]
    ];
    const gripFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gripSpinePts, L.gripThickX * 0.62, 0.005 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.12);
    const gripFrame = markNamedPart(makeMesh('revolver_grip_frame', gripFrameGeo, matBrass));
    animGroup.add(gripFrame);
    gripFrameGeo.dispose();

    const scalePts = [
        [-0.072 * S, -0.058 * S],
        [-0.026 * S, -0.062 * S],
        [0.010 * S, -0.014 * S],
        [0.036 * S, 0.044 * S],
        [0.010 * S, 0.064 * S],
        [-0.018 * S, 0.036 * S],
        [-0.042 * S, -0.008 * S]
    ];
    const scaleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(scalePts, 0.016 * S, 0.005 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.08);
    const rivetGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const gripScale = markNamedPart(makeMesh(`revolver_grip_scale_${tag}`, scaleGeo, matWood));
        gripScale.position.set(sx * (L.gripThickX * 0.36), 0, 0);
        animGroup.add(gripScale);

        const medallion = makeMesh(`grip_medallion_${tag}`, rivetGeo, matBrass);
        medallion.scale.set(0.55, 1.4, 1.4);
        medallion.position.set(sx * (L.gripThickX * 0.52), -0.012 * S, -0.018 * S);
        animGroup.add(medallion);
    }
    scaleGeo.dispose();

    const buttCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripThickX * 0.96, 0.022 * S, 0.074 * S, 0.006 * S, 2, 2.5));
    const buttCap = markNamedPart(makeMesh('revolver_buttcap', buttCapGeo, matBrass));
    buttCap.position.set(0, -0.070 * S, -0.050 * S);
    buttCap.rotation.x = 0.08;
    animGroup.add(buttCap);
    buttCapGeo.dispose();

    const lanyardGeo = new THREE.TorusGeometry(0.012 * S, 0.0036 * S, 6, 12);
    const lanyardRing = makeMesh('revolver_lanyard_ring', lanyardGeo, matBrass);
    lanyardRing.position.set(0, -0.084 * S, -0.054 * S);
    lanyardRing.rotation.y = Math.PI * 0.5;
    animGroup.add(lanyardRing);
    lanyardGeo.dispose();

    // Trigger Guard Loop & Articulated Trigger
    const guardTubeGeo = makeTaperedTube([
        [0, L.frameBotY + 0.006 * S, L.cylRearZ + 0.044 * S],
        [0, L.frameBotY - 0.026 * S, L.cylRearZ + 0.040 * S],
        [0, L.frameBotY - 0.034 * S, L.cylRearZ + 0.012 * S],
        [0, L.frameBotY - 0.024 * S, L.cylRearZ - 0.018 * S],
        [0, L.frameBotY + 0.004 * S, L.cylRearZ - 0.024 * S]
    ], 0.0068 * S, 18, 8, { profile: 'strap', aspect: 1.5, normalHint: [1, 0, 0] });
    const triggerGuard = markNamedPart(makeMesh('revolver_trigger_guard', guardTubeGeo, matBrass));
    animGroup.add(triggerGuard);
    guardTubeGeo.dispose();

    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, L.triggerPivotY, L.triggerPivotZ], {
        role: 'trigger_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] }
    }));
    const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.005 * S, 0.006 * S], [0.006 * S, 0.006 * S],
        [0.008 * S, -0.016 * S], [0.000 * S, -0.028 * S],
        [-0.008 * S, -0.024 * S], [-0.002 * S, -0.012 * S]
    ], 0.009 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2 }), 0.12);
    triggerPivot.add(makeMesh('revolver_trigger', triggerGeo, matBrass));
    triggerGeo.dispose();

    // Articulated Hammer Spur
    const hammerPivot = markNamedPart(mountPivotAtLocal('hammer_pivot', animGroup, [0, L.hammerPivotY, L.hammerPivotZ], {
        role: 'hammer_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-42, 0] }
    }));
    const hammerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.012 * S, -0.010 * S], [0.014 * S, -0.008 * S],
        [0.018 * S, 0.024 * S], [0.006 * S, 0.036 * S],
        [-0.026 * S, 0.044 * S], [-0.030 * S, 0.034 * S],
        [-0.014 * S, 0.020 * S]
    ], 0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.14);
    hammerPivot.add(makeMesh('revolver_hammer', hammerGeo, matBrass));
    hammerGeo.dispose();

    // 3. Revolving Six-Chamber Cylinder Assembly (Centered in cylinder_pivot)
    const cylinderPivot = markNamedPart(mountPivotAtLocal('cylinder_pivot', animGroup, [0, L.cylCenterY, L.cylCenterZ], {
        role: 'rotary_cylinder', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const halfCL = L.cylLen * 0.5;
    const cylBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -halfCL], [L.rCyl * 0.88, -halfCL], [L.rCyl, -halfCL + 0.007 * S],
        [L.rCyl, halfCL - 0.007 * S], [L.rCyl * 0.88, halfCL], [0, halfCL]
    ], 24), 0.12);
    const cylBody = markNamedPart(makeMesh('revolver_cylinder_body', cylBodyGeo, matBarrel));
    cylBody.rotation.x = Math.PI * 0.5;
    cylinderPivot.add(cylBody);
    cylBodyGeo.dispose();

    const fluteRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.010 * S, L.cylLen * 0.72, 0.003 * S, 2, 2.5));
    const chamberGeo = makeLatheProfile([
        [0, -0.003 * S], [L.rChamber, -0.003 * S], [L.rChamber, 0.003 * S], [0, 0.003 * S]
    ], 12);
    const rimGeo = makeLatheProfile([
        [0, -0.0035 * S], [L.rChamber * 1.06, -0.0035 * S], [L.rChamber * 1.06, 0.0035 * S], [0, 0.0035 * S]
    ], 12);
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3 + Math.PI * 0.5;
        const cx = Math.cos(ang) * L.rChamberRing;
        const cy = Math.sin(ang) * L.rChamberRing;
        const ch = makeMesh(`cylinder_chamber_${i + 1}`, chamberGeo, matDark);
        ch.rotation.x = Math.PI * 0.5;
        ch.position.set(cx, cy, halfCL - 0.001 * S);
        cylinderPivot.add(ch);

        const brassRim = makeMesh(`cylinder_cartridge_${i + 1}`, rimGeo, matBrass);
        brassRim.rotation.x = Math.PI * 0.5;
        brassRim.position.set(cx, cy, -halfCL + 0.001 * S);
        cylinderPivot.add(brassRim);

        const ribAng = ang + Math.PI / 6;
        const rib = makeMesh(`cylinder_flute_rib_${i + 1}`, fluteRibGeo, matFrame);
        rib.position.set(Math.cos(ribAng) * (L.rCyl - 0.001 * S), Math.sin(ribAng) * (L.rCyl - 0.001 * S), 0);
        rib.rotation.z = ribAng;
        cylinderPivot.add(rib);
    }
    fluteRibGeo.dispose();
    chamberGeo.dispose();
    rimGeo.dispose();

    const ratchetGeo = makeBeveledExtrude(makeCogPoints(6, L.rCyl * 0.34, L.rCyl * 0.18, 0.45), 0.006 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 });
    const ratchet = makeMesh('cylinder_ratchet_star', ratchetGeo, matDark);
    ratchet.position.set(0, 0, -halfCL - 0.002 * S);
    cylinderPivot.add(ratchet);
    ratchetGeo.dispose();

    // Side Crane Yoke & Frame Pins
    const craneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.036 * S, 0.022 * S, 0.003 * S, 2, 2.5));
    const craneYoke = markNamedPart(makeMesh('revolver_crane_yoke', craneGeo, matFrame));
    craneYoke.position.set(-L.rCyl * 0.56, L.cylCenterY - L.rCyl * 0.62, L.cylFrontZ + 0.012 * S);
    animGroup.add(craneYoke);
    craneGeo.dispose();

    for (const sx of [-1, 1]) {
        const pin = makeMesh(`frame_axis_pin_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        pin.position.set(sx * (L.frameThickX * 0.50), L.hammerPivotY, L.hammerPivotZ);
        animGroup.add(pin);
    }
    rivetGeo.dispose();

    // 4. Heavy Octagonal Barrel, Ventilated Top Rib, Underlug & Sliding Ejector Rod
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4 + Math.PI / 8;
        octPts.push([Math.cos(a) * L.rBarrel, Math.sin(a) * L.rBarrel]);
    }
    const barrelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.barrelLen, 0.004 * S, {
        axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2
    }), 0.14);
    const barrelMesh = markNamedPart(makeMesh('revolver_barrel', barrelGeo, matBarrel));
    barrelMesh.position.set(0, L.barrelY, L.barrelStartZ + L.barrelLen * 0.5);
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    // Ventilated Top Rib
    const ribLen = L.barrelLen - 0.026 * S;
    const topRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.010 * S, ribLen, 0.0025 * S, 2, 2.5));
    const topRib = markNamedPart(makeMesh('barrel_top_rib', topRibGeo, matFrame));
    topRib.position.set(0, L.barrelY + L.rBarrel + 0.007 * S, L.barrelStartZ + L.barrelLen * 0.5 - 0.006 * S);
    animGroup.add(topRib);
    topRibGeo.dispose();

    const ventCount = Math.max(2, Math.round(L.barrelLen / (0.075 * S)));
    const postGeo = makeRoundedBox(0.014 * S, 0.010 * S, 0.012 * S, 0.002 * S, 2, 2.5);
    for (let i = 0; i < ventCount; i++) {
        const t = (i + 0.5) / ventCount;
        const post = makeMesh(`barrel_rib_post_${i + 1}`, postGeo, matFrame);
        post.position.set(0, L.barrelY + L.rBarrel + 0.001 * S, L.barrelStartZ + 0.016 * S + t * (ribLen - 0.024 * S));
        animGroup.add(post);
    }
    postGeo.dispose();

    // Underlug Shroud & Prismatic Ejector Rod (-Z slide)
    const lugLen = L.barrelLen * 0.80;
    const underlugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.barrelStartZ - 0.004 * S, L.barrelY - L.rBarrel + 0.006 * S],
        [L.barrelStartZ + lugLen, L.barrelY - L.rBarrel + 0.006 * S],
        [L.barrelStartZ + lugLen - 0.016 * S, L.barrelY - L.rBarrel - 0.024 * S],
        [L.barrelStartZ - 0.004 * S, L.barrelY - L.rBarrel - 0.024 * S]
    ], 0.024 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
    const underlug = markNamedPart(makeMesh('barrel_underlug', underlugGeo, matFrame));
    animGroup.add(underlug);
    underlugGeo.dispose();

    const ejectorPivot = markNamedPart(mountPivotAtLocal('ejector_rod_pivot', animGroup, [0, L.barrelY - L.rBarrel - 0.012 * S, L.barrelStartZ + lugLen * 0.5], {
        role: 'ejector_slide', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.042 * S, 0] }, defaultOpenRatio: 0
    }));
    const ejectorOffset = makeOffsetGroup(ejectorPivot, 'ejector_rod_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });
    const ejHalf = lugLen * 0.52;
    const ejGeo = makeLatheProfile([
        [0, -ejHalf], [0.0055 * S, -ejHalf], [0.0055 * S, ejHalf - 0.012 * S],
        [0.009 * S, ejHalf - 0.008 * S], [0.009 * S, ejHalf], [0, ejHalf]
    ], 12);
    const ejMesh = makeMesh('revolver_ejector_rod', ejGeo, matBrass);
    ejMesh.rotation.x = Math.PI * 0.5;
    ejectorOffset.add(ejMesh);
    ejGeo.dispose();

    // Front Blade Sight (Strictly above barrel top, clear of +Z bore corridor)
    const frontSightZ = L.barrelEndZ - 0.022 * S;
    const frontSightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [frontSightZ - 0.016 * S, L.barrelY + L.rBarrel + 0.006 * S],
        [frontSightZ + 0.012 * S, L.barrelY + L.rBarrel + 0.006 * S],
        [frontSightZ + 0.008 * S, L.barrelY + L.rBarrel + 0.026 * S],
        [frontSightZ - 0.002 * S, L.barrelY + L.rBarrel + 0.026 * S]
    ], 0.009 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2 }), 0.12);
    const frontSight = markNamedPart(makeMesh('revolver_front_sight', frontSightGeo, matDark));
    animGroup.add(frontSight);
    frontSightGeo.dispose();

    const frontDot = makeMesh('front_sight_dot', sightDotGeo, matSight, false);
    frontDot.position.set(0, L.barrelY + L.rBarrel + 0.021 * S, frontSightZ - 0.002 * S);
    animGroup.add(frontDot);
    sightDotGeo.dispose();

    // 5. Optional Tactical Scope & Ported Muzzle Compensator (Structure Knob)
    if (hasScopeAndComp) {
        const compGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBarrel * 2.15, L.rBarrel * 2.25, L.compLen + 0.008 * S, 0.005 * S, 2, 2.5));
        const compMesh = markNamedPart(makeMesh('revolver_compensator', compGeo, matFrame));
        compMesh.position.set(0, L.barrelY - 0.002 * S, L.barrelEndZ + L.compLen * 0.5 - 0.002 * S);
        animGroup.add(compMesh);
        compGeo.dispose();

        const portGeo = makeRecessedPanel(0.024 * S, 0.008 * S, 0.032 * S, 0.005 * S, 0.005 * S, 0.0015 * S, { upAxis: '+y' });
        const compPort = makeMesh('compensator_top_ports', portGeo, matDark);
        compPort.position.set(0, L.barrelY + L.rBarrel * 1.12, L.barrelEndZ + L.compLen * 0.5);
        animGroup.add(compPort);
        portGeo.dispose();

        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.010 * S, 0.115 * S, 0.0025 * S, 2, 2.5));
        const railMesh = markNamedPart(makeMesh('revolver_optic_rail', railGeo, matDark));
        railMesh.position.set(0, L.frameTopY + 0.006 * S, L.cylCenterZ + 0.012 * S);
        animGroup.add(railMesh);
        railGeo.dispose();

        const scopeY = L.frameTopY + 0.040 * S;
        const scopeZ = L.cylCenterZ + 0.016 * S;
        const ringGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.034 * S, 0.014 * S, 0.004 * S, 2, 2.5));
        for (const dz of [-0.034 * S, 0.034 * S]) {
            const ring = makeMesh(`scope_mount_ring_${dz > 0 ? 'f' : 'r'}`, ringGeo, matBrass);
            ring.position.set(0, L.frameTopY + 0.022 * S, scopeZ + dz);
            animGroup.add(ring);
        }
        ringGeo.dispose();

        const scopeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.072 * S], [0.017 * S, -0.072 * S], [0.019 * S, -0.048 * S],
            [0.014 * S, -0.036 * S], [0.014 * S, 0.036 * S],
            [0.021 * S, 0.052 * S], [0.021 * S, 0.074 * S], [0, 0.074 * S]
        ], 18), 0.12);
        const scopeMesh = markNamedPart(makeMesh('revolver_scope', scopeGeo, matFrame));
        scopeMesh.rotation.x = Math.PI * 0.5;
        scopeMesh.position.set(0, scopeY, scopeZ);
        animGroup.add(scopeMesh);
        scopeGeo.dispose();

        const lensGeoF = makeLatheProfile([[0, -0.002 * S], [0.017 * S, -0.002 * S], [0.017 * S, 0.002 * S], [0, 0.002 * S]], 16);
        const lensF = makeMesh('scope_lens_front', lensGeoF, matGlass, false);
        lensF.rotation.x = Math.PI * 0.5;
        lensF.position.set(0, scopeY, scopeZ + 0.074 * S);
        animGroup.add(lensF);
        lensGeoF.dispose();

        const lensGeoR = makeLatheProfile([[0, -0.002 * S], [0.014 * S, -0.002 * S], [0.014 * S, 0.002 * S], [0, 0.002 * S]], 16);
        const lensR = makeMesh('scope_lens_rear', lensGeoR, matGlass, false);
        lensR.rotation.x = Math.PI * 0.5;
        lensR.position.set(0, scopeY, scopeZ - 0.072 * S);
        animGroup.add(lensR);
        lensGeoR.dispose();
    }

    // Muzzle Crown Collar & Deep Dark Bore Recess (Zero +Z Obstruction)
    const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.005 * S], [L.rBarrel * 0.94, -0.005 * S], [L.rBarrel * 0.98, 0.002 * S],
        [L.rBarrel * 0.72, 0.005 * S], [0, 0.005 * S]
    ], 18), 0.12);
    const muzzleCrown = markNamedPart(makeMesh('revolver_muzzle_crown', crownGeo, matBrass));
    muzzleCrown.rotation.x = Math.PI * 0.5;
    muzzleCrown.position.set(0, L.barrelY, L.muzzleZ - 0.002 * S);
    animGroup.add(muzzleCrown);
    crownGeo.dispose();

    const boreGeo = makeLatheProfile([
        [0, -0.003 * S], [L.rBarrel * 0.54, -0.003 * S], [L.rBarrel * 0.54, 0.003 * S], [0, 0.003 * S]
    ], 14);
    const muzzleBore = makeMesh('revolver_muzzle_bore', boreGeo, matDark);
    muzzleBore.rotation.x = Math.PI * 0.5;
    muzzleBore.position.set(0, L.barrelY, L.muzzleZ + 0.001 * S);
    animGroup.add(muzzleBore);
    boreGeo.dispose();

    // Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ + 0.008 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.frameTopY + 0.008 * S, L.cylCenterZ + 0.012 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_revolver_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}