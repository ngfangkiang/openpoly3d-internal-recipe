// Asset: retractable_tape_measure | Pack: construction | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'retractable_tape_measure',
    name: 'Retractable Tape Measure',
    pack: 'construction',
    archetype: 'interactive_prop',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.18, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['tool', 'collectible_pickup'],
    sceneTags: ['tape', 'measure', 'tool', 'construction', 'workshop', 'hardware', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_yellow', options: ['safety_yellow', 'hazard_orange', 'stealth_gray'] },
        extension: { type: 'number', group: 'proportion', default: 0.25, min: 0.0, max: 1.0, step: 0.05 },
        hasRubberGrip: { type: 'boolean', group: 'structure', default: true },
        hasMetalClip: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Standard Safety Yellow', values: { colorway: 'safety_yellow', extension: 0.25, hasRubberGrip: true, hasMetalClip: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Mini Measure', values: { colorway: 'stealth_gray', extension: 0.0, hasRubberGrip: false, hasMetalClip: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Heavy Duty 10M tape', values: { colorway: 'hazard_orange', extension: 0.80, hasRubberGrip: true, hasMetalClip: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Luminous Workshop Edition', values: { colorway: 'safety_yellow', extension: 0.40, hasRubberGrip: true, hasMetalClip: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Steel Surveyor', values: { colorway: 'stealth_gray', extension: 0.60, hasRubberGrip: false, hasMetalClip: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_toolbox', 'heavy_industrial_workbench', 'folding_safety_cone', 'adjustable_jaw_wrench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeOffsetGroup,
        registerStyleUpdater, markNamedPart, mountPivotAtLocal, mountSurfaceDecal, makeCanvasDecal,
        bakeConvexEdgeHighlight, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_yellow', 'hazard_orange', 'stealth_gray'], 'safety_yellow');
    const extension = clamp(options.extension, 0.0, 1.0, 0.25);
    const hasRubberGrip = options.hasRubberGrip !== undefined ? Boolean(options.hasRubberGrip) : true;
    const hasMetalClip = options.hasMetalClip !== undefined ? Boolean(options.hasMetalClip) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, extension, hasRubberGrip, hasMetalClip, nightMode, scale: S });

    const PALETTES = {
        safety_yellow: { primary: '#FCD116', secondary: '#242526', accent: '#E01A22' },
        hazard_orange: { primary: '#FF5E00', secondary: '#1C1D1E', accent: '#3B5998' },
        stealth_gray:  { primary: '#7A828E', secondary: '#121314', accent: '#00E5FF' }
    };
    const pal = PALETTES[colorway];

    const L = strictLayout({
        S,
        caseW: 0.16 * S,
        caseH: 0.15 * S,
        caseD: 0.08 * S,
        cornerR: 0.038 * S,
        gripInset: 0.008 * S,
        clipW: 0.024 * S,
        clipH: 0.08 * S,
        strapT: 0.006 * S,
        tapeW: 0.022 * S,
        maxTapeLength: 0.45 * S,
        hookW: 0.026 * S,
        hookH: 0.016 * S
    });

    const matPrimary = makeMat('mat_tape_primary', 'primary_surface', { color: pal.primary, roughness: 0.32, metalness: 0.1 });
    const matRubber = makeMat('mat_tape_rubber', 'organic_skin', { color: pal.secondary, roughness: 0.72, metalness: 0.05, microKind: 'rubber' });
    const matHardware = makeMat('mat_tape_hardware', 'metal_hardware', { color: '#B8C4D0', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.9 });
    const matYellowTape = makeMat('mat_tape_blade', 'primary_surface', { color: '#FFF176', roughness: 0.28, metalness: 0.2 });
    const matRedHook = makeMat('mat_tape_hook', 'secondary_trim', { color: pal.accent, roughness: 0.4, metalness: 0.3 });
    const matLuminescent = makeMat('mat_tape_lume', 'emissive_core', {
        color: '#39FF14',
        emissive: '#39FF14',
        emissiveIntensity: nightMode ? 1.50 : 0.0,
        dayEmissive: '#39FF14',
        dayEmissiveIntensity: 0.0,
        nightEmissive: '#39FF14',
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
        if (matByName.mat_tape_primary) matByName.mat_tape_primary.color.set(p.primary);
        if (matByName.mat_tape_rubber) matByName.mat_tape_rubber.color.set(p.secondary);
        if (matByName.mat_tape_hook) matByName.mat_tape_hook.color.set(p.accent);
    });

    const caseBaseGroup = makeOffsetGroup(animGroup, 'case_base_offset', { pos: [0, L.caseH * 0.5, 0] });

    const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW, L.caseH, L.caseD, L.cornerR, { segments: 3, smoothness: 2.25 }));
    const bodyMesh = makeMesh('tape_housing_body', bodyGeo, matPrimary);
    caseBaseGroup.add(markNamedPart(bodyMesh));
    bodyGeo.dispose();

    if (hasRubberGrip) {
        const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.003 * S, L.caseH + 0.003 * S, L.caseD - 0.008 * S, L.cornerR + 0.002 * S, { segments: 3, smoothness: 2.3 }));
        const gripMesh = makeMesh('tape_housing_grip', gripGeo, matRubber);
        caseBaseGroup.add(gripMesh);
        gripGeo.dispose();

        const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.caseH + 0.004 * S, L.caseD + 0.002 * S, 0.008 * S, { segments: 2, smoothness: 2.1 }));
        const bumperMesh = makeMesh('tape_front_bumper', bumperGeo, matRubber);
        bumperMesh.position.set(L.caseW * 0.44, 0, 0);
        caseBaseGroup.add(bumperMesh);
        bumperGeo.dispose();
    }

    const sideDiscGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.caseH * 0.28, 0], [L.caseH * 0.32, 0.004 * S], [L.caseH * 0.25, 0.006 * S], [0, 0.006 * S]
    ], 16));

    const leftDisc = makeMesh('tape_side_disc_l', sideDiscGeo, matRubber);
    leftDisc.rotation.y = Math.PI * 0.5;
    leftDisc.position.set(0, 0, L.caseD * 0.5);
    caseBaseGroup.add(leftDisc);

    const rightDisc = makeMesh('tape_side_disc_r', sideDiscGeo, matRubber);
    rightDisc.rotation.y = -Math.PI * 0.5;
    rightDisc.position.set(0, 0, -L.caseD * 0.5);
    caseBaseGroup.add(rightDisc);
    sideDiscGeo.dispose();

    const decalMat = makeCanvasDecal('tape_measurement_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1C1D1E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.primary;
        ctx.lineWidth = 12;
        ctx.strokeRect(12, 12, w - 24, h - 24);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 84px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('5m', w * 0.5, h * 0.45, w - 48);

        ctx.fillStyle = pal.primary;
        ctx.font = '52px monospace';
        ctx.fillText('PRO-SERIES', w * 0.5, h * 0.76, w - 48);
    }, { size: 256, transparent: false, roughness: 0.15, metalness: 0.1 });

    mountSurfaceDecal('brand_decal_l', leftDisc, decalMat, [L.caseH * 0.44, L.caseH * 0.44], { face: '+z', shape: 'circle', surfaceOffset: 0.0065 });

    const lockMat = makeMat('mat_tape_lock', 'primary_surface', { color: pal.accent, roughness: 0.3, metalness: 0.15 });
    const lockHoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.046 * S, 0.038 * S, 0.006 * S, { segments: 2 }));
    const lockHole = makeMesh('tape_lock_slide_track', lockHoleGeo, matRubber);
    lockHole.position.set(L.caseW * 0.5 - 0.001 * S, L.caseH * 0.12, 0);
    caseBaseGroup.add(lockHole);
    lockHoleGeo.dispose();

    const lockBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.028 * S, 0.032 * S, 0.004 * S, { segments: 2 }));
    const lockBtn = makeMesh('tape_lock_button', lockBtnGeo, lockMat);
    lockBtn.position.set(L.caseW * 0.5 + 0.008 * S, L.caseH * 0.14, 0);
    caseBaseGroup.add(lockBtn);
    lockBtnGeo.dispose();

    if (hasMetalClip) {
        const clipProfile = [
            [0, L.clipH * 0.48],
            [L.clipW * 0.3, L.clipH * 0.48],
            [L.clipW, L.clipH * 0.32],
            [L.clipW, -L.clipH * 0.36],
            [L.clipW * 0.6, -L.clipH * 0.48],
            [0, -L.clipH * 0.48]
        ];
        const clipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clipProfile, 0.004 * S, 0.0015 * S, { axis: 'z' }));
        const metalClip = makeMesh('tape_belt_clip', clipGeo, matHardware);
        metalClip.position.set(-0.016 * S, 0, -L.caseD * 0.5 - 0.002 * S);
        caseBaseGroup.add(metalClip);
        clipGeo.dispose();

        const screwGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.004 * S, 12);
        const clipScrew = makeMesh('tape_clip_screw', screwGeo, matHardware);
        clipScrew.rotation.x = Math.PI * 0.5;
        clipScrew.position.set(-0.016 * S, L.clipH * 0.2, -L.caseD * 0.5 - 0.004 * S);
        caseBaseGroup.add(clipScrew);
        screwGeo.dispose();
    }

    const eyeletGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.016 * S, 8);
    const eyelet = makeMesh('tape_strap_eyelet', eyeletGeo, matHardware);
    eyelet.position.set(-L.caseW * 0.44, -L.caseH * 0.4, 0);
    caseBaseGroup.add(eyelet);
    eyeletGeo.dispose();

    const strapPoints = [];
    const strapSegments = 8;
    for (let i = 0; i <= strapSegments; i++) {
        const theta = (i / strapSegments) * Math.PI * 1.2;
        const radius = 0.048 * S;
        strapPoints.push([
            -L.caseW * 0.44 - Math.cos(theta) * radius,
            -L.caseH * 0.4 - Math.sin(theta) * radius * 0.62,
            0.0
        ]);
    }
    const strapGeo = makeTaperedTube(strapPoints, L.strapT, 12, 6, { profile: 'strap' });
    const wristStrap = makeMesh('tape_hand_strap', strapGeo, matRubber);
    caseBaseGroup.add(wristStrap);
    strapGeo.dispose();

    const tapePivot = mountPivotAtLocal('blade_joint', caseBaseGroup, [L.caseW * 0.45, -L.caseH * 0.38, 0], {
        kind: 'prismatic_slide',
        role: 'extension_slide',
        axes: ['x'],
        limitsMeters: { x: [0, L.maxTapeLength] },
        defaultOpenRatio: 0.25
    });

    const tapeOffset = makeOffsetGroup(tapePivot, 'blade_extend_offset', { pos: [0, 0, 0] });

    const currentExt = L.maxTapeLength * extension;
    const ribSegs = Math.max(4, Math.floor(currentExt / (0.015 * S)));
    const tapePoints = [];
    for (let i = 0; i <= ribSegs; i++) {
        const u = i / ribSegs;
        tapePoints.push([
            -u * currentExt,
            0,
            0
        ]);
    }

    const tapeGeo = makeTaperedTube(tapePoints, L.tapeW, ribSegs, 8, { profile: 'ribbon', aspect: 0.12 });
    const tapeBlade = makeMesh('tape_blade_strip', tapeGeo, matYellowTape);
    tapeOffset.add(markNamedPart(tapeBlade));
    tapeGeo.dispose();

    if (nightMode) {
        const lumeGeo = makeTaperedTube(tapePoints, L.tapeW * 0.22, ribSegs, 4, { profile: 'ribbon', aspect: 0.05 });
        const lumeStrip = makeMesh('tape_blade_luminescent_strip', lumeGeo, matLuminescent);
        lumeStrip.position.y = 0.001 * S;
        tapeOffset.add(lumeStrip);
        lumeGeo.dispose();
    }

    const hookProfile = [
        [0, 0],
        [0.004 * S, 0],
        [0.004 * S, -L.hookH * 0.8],
        [L.hookW * 0.4, -L.hookH],
        [-L.hookW * 0.4, -L.hookH],
        [-0.004 * S, -L.hookH * 0.8],
        [-0.004 * S, 0]
    ];
    const hookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hookProfile, L.tapeW + 0.002 * S, 0.0012 * S, { axis: 'z' }));
    const bladeHook = makeMesh('tape_blade_metal_hook', hookGeo, matRedHook);
    bladeHook.rotation.y = Math.PI * 0.5;
    bladeHook.position.set(0.002 * S, 0, 0);
    tapeOffset.add(markNamedPart(bladeHook));
    hookGeo.dispose();

    const rivetGeo = new THREE.CylinderGeometry(0.0015 * S, 0.0015 * S, 0.005 * S, 8);
    for (const rx of [-0.008 * S, -0.018 * S]) {
        const rivet = makeMesh('tape_rivet', rivetGeo, matHardware);
        rivet.position.set(rx, 0, 0);
        tapeOffset.add(rivet);
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'tool' });
    addAutoCollider(animGroup, { name: 'col_tape_housing', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}