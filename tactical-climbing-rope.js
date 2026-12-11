// Asset: tactical_climbing_rope | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (#6) | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)
// Coiled tactical kernmantle climbing rope with cinch straps, spec patch, and optional rappel hardware kit.

export const meta = {
    id: 'tactical_climbing_rope',
    name: 'Tactical Climbing Rope',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tactical_gear', 'climbing_equipment'],
    sceneTags: ['tactical', 'climbing', 'rope', 'carabiner', 'survival', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_olive', options: ['ranger_olive', 'rescue_orange', 'stealth_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilTurns: { type: 'number', group: 'proportion', default: 5, min: 3, max: 7, step: 1 },
        hasRappelKit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Alpine Coil', values: { colorway: 'ranger_olive', accentColor: '', coilTurns: 5, hasRappelKit: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Patrol Line', values: { colorway: 'stealth_ops', accentColor: '', coilTurns: 3, hasRappelKit: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Heavy Rescue Haul', values: { colorway: 'rescue_orange', accentColor: '', coilTurns: 7, hasRappelKit: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night Ops Tracer Coil', values: { colorway: 'stealth_ops', accentColor: '#00E5FF', coilTurns: 5, hasRappelKit: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Bare High-Vis Rope', values: { colorway: 'rescue_orange', accentColor: '#FF9E2C', coilTurns: 6, hasRappelKit: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_grappling_hook', 'expedition_carabiner_rack', 'tactical_med_kit', 'rescue_flare_canister'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeGroup,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_olive', 'rescue_orange', 'stealth_ops'], 'ranger_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilTurns = clampInt(options.coilTurns, 3, 7, 5);
    const hasRappelKit = options.hasRappelKit !== undefined ? Boolean(options.hasRappelKit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, coilTurns, hasRappelKit, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'ranger_assassin'
    });

    const PALETTES = {
        ranger_olive: { rope: '#4B5D43', strap: '#2D3238', rubber: '#262A30', alloy: '#6B7682', accent: '#D4A24C', glow: '#76FF03' },
        rescue_orange: { rope: '#D95B26', strap: '#2E323A', rubber: '#23272D', alloy: '#9AA6B2', accent: '#FFB300', glow: '#FF9E2C' },
        stealth_ops: { rope: '#3A414A', strap: '#22262C', rubber: '#1C2025', alloy: '#56606C', accent: '#00E5FF', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_olive;
    const accentHex = resolveHex(accentColor, pal.accent);
    const glowHex = resolveHex(accentColor, pal.glow);

    const rRope = 0.022 * S;
    const stepY = 0.035 * S;
    const stackH = rRope * 2 + (coilTurns - 1) * stepY;

    const L = strictLayout({
        S,
        coilTurns,
        rCoilX: 0.168 * S,
        rCoilZ: 0.142 * S,
        rRope,
        stepY,
        innerOffset: 0.034 * S,
        stackH,
        rInX: 0.134 * S,
        rInZ: 0.108 * S,
        strapPad: 0.005 * S
    });

    const matRope = makeMat('mat_rope_sheath', 'cloth_accent', {
        color: pal.rope, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold',
        weathering: roleProfile.weatheringPreset
    });
    const matStrap = makeMat('mat_strap_webbing', 'secondary_trim', {
        color: pal.strap, roughness: 0.78, metalness: 0.02, microKind: 'woven_basket'
    });
    const matRubber = makeMat('mat_rubber_grip', 'primary_surface', {
        color: pal.rubber, roughness: 0.56, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matAlloy = makeMat('mat_hardware_alloy', 'metal_hardware', {
        color: pal.alloy, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matAccent = makeMat('mat_accent_anodized', 'metal_hardware', {
        color: accentHex, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matChemCore = makeMat('mat_chemlight_core', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matChemShell = makeMat('mat_chemlight_shell', 'glass_clear', {
        color: '#E4F7FF', roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
    });

    const matSpecDecal = makeCanvasDecal('mat_spec_patch_decal', (ctx, w, h) => {
        ctx.fillStyle = '#252A30';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = accentHex;
        ctx.fillRect(20, 22, w - 40, 22);
        ctx.fillStyle = '#181B20';
        ctx.font = 'bold 16px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TACTICAL KERNMANTLE', w * 0.5, 33, w - 48);
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('11MM / 28kN', w * 0.5, h * 0.56, w - 40);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('STATIC RAPPELLING LINE', w * 0.5, h * 0.80, w - 40);
    }, { width: 256, height: 144, roughness: 0.62, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
        const aHex = rHex(applied.accentColor, p.accent);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rope_sheath) matByName.mat_rope_sheath.color.set(p.rope);
        if (matByName.mat_strap_webbing) matByName.mat_strap_webbing.color.set(p.strap);
        if (matByName.mat_rubber_grip) matByName.mat_rubber_grip.color.set(p.rubber);
        if (matByName.mat_hardware_alloy) matByName.mat_hardware_alloy.color.set(p.alloy);
        if (matByName.mat_accent_anodized) matByName.mat_accent_anodized.color.set(aHex);
        if (matByName.mat_chemlight_core) {
            matByName.mat_chemlight_core.color.set(gHex);
            setDayEmissive(matByName.mat_chemlight_core, gHex, 0.28);
            setNightEmissive(matByName.mat_chemlight_core, gHex, 1.45);
        }
    });

    // ---- 1. Primary Massing: Stacked Dual-Layer Helical Rope Coils ----
    const coilGroup = makeGroup('rope_coil_stack');
    animGroup.add(coilGroup);

    for (let i = 0; i < L.coilTurns; i++) {
        const yBase = L.rRope + i * L.stepY;
        const pts = [];
        const phase = i * 1.15;
        for (let k = 0; k < 16; k++) {
            const a = (k / 16) * Math.PI * 2;
            const wob = (rand() - 0.5) * 0.003 * S;
            const rx = L.rCoilX + Math.sin(a * 3 + phase) * 0.0025 * S + wob;
            const rz = L.rCoilZ + Math.cos(a * 2 + phase) * 0.0025 * S + wob;
            const dy = Math.sin(a * 2 + phase) * 0.0018 * S;
            pts.push([Math.cos(a) * rx, yBase + dy, Math.sin(a) * rz]);
        }
        const coilGeo = makeTaperedTube(pts, L.rRope, 28, 8, { closed: true, profile: 'round' });
        const coilMesh = makeMesh(`rope_outer_coil_${i + 1}`, coilGeo, matRope);
        if (i === 0 || i === L.coilTurns - 1) markNamedPart(coilMesh);
        coilGroup.add(coilMesh);
        coilGeo.dispose();
    }

    for (let j = 0; j < L.coilTurns - 1; j++) {
        const yBase = L.rRope + (j + 0.5) * L.stepY;
        const pts = [];
        const phase = j * 1.45 + 0.7;
        for (let k = 0; k < 14; k++) {
            const a = (k / 14) * Math.PI * 2;
            const wob = (rand() - 0.5) * 0.0025 * S;
            const rx = L.rInX + Math.cos(a * 2 + phase) * 0.002 * S + wob;
            const rz = L.rInZ + Math.sin(a * 3 + phase) * 0.002 * S + wob;
            pts.push([Math.cos(a) * rx, yBase, Math.sin(a) * rz]);
        }
        const inGeo = makeTaperedTube(pts, L.rRope * 0.96, 24, 8, { closed: true, profile: 'round' });
        coilGroup.add(makeMesh(`rope_inner_coil_${j + 1}`, inGeo, matRope));
        inGeo.dispose();
    }

    // ---- 2. Secondary Massing: Left & Right Tactical Cinch Straps + Quick-Release Buckles ----
    const xStrapOut = L.rCoilX + L.rRope + L.strapPad;
    const xStrapIn = L.rInX - L.rRope - L.strapPad;
    const xStrapMid = (xStrapOut + xStrapIn) * 0.5;
    const yStrapBot = 0.005 * S;
    const yStrapTop = L.stackH + L.strapPad;
    const yStrapMid = (yStrapBot + yStrapTop) * 0.5;

    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const sPts = [
            [sgn * xStrapOut, yStrapMid, 0],
            [sgn * xStrapOut, yStrapTop - 0.012 * S, 0],
            [sgn * (xStrapOut - 0.012 * S), yStrapTop, 0],
            [sgn * xStrapMid, yStrapTop + 0.002 * S, 0],
            [sgn * (xStrapIn + 0.012 * S), yStrapTop, 0],
            [sgn * xStrapIn, yStrapTop - 0.012 * S, 0],
            [sgn * xStrapIn, yStrapMid, 0],
            [sgn * xStrapIn, yStrapBot + 0.012 * S, 0],
            [sgn * (xStrapIn + 0.012 * S), yStrapBot, 0],
            [sgn * xStrapMid, yStrapBot, 0],
            [sgn * (xStrapOut - 0.012 * S), yStrapBot, 0],
            [sgn * xStrapOut, yStrapBot + 0.012 * S, 0]
        ];
        const strapGeo = makeTaperedTube(sPts, 0.014 * S, 24, 6, {
            closed: true, profile: 'strap', aspect: 0.34, widthHint: [0, 0, 1]
        });
        const strapMesh = makeMesh(`cinch_strap_${sideTag}`, strapGeo, matStrap);
        markNamedPart(strapMesh);
        animGroup.add(strapMesh);
        strapGeo.dispose();

        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.016 * S, 0.036 * S, 0.004 * S, 2, 2.4));
        const buckle = makeMesh(`cinch_buckle_${sideTag}`, buckleGeo, matRubber);
        buckle.position.set(sgn * xStrapMid, yStrapTop + 0.006 * S, 0);
        markNamedPart(buckle);
        animGroup.add(buckle);
        buckleGeo.dispose();

        const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.012 * S, 0.042 * S, 0.003 * S, 2, 2.3));
        const latch = makeMesh(`cinch_buckle_latch_${sideTag}`, latchGeo, matAccent);
        latch.position.set(sgn * (xStrapMid + 0.006 * S), yStrapTop + 0.008 * S, 0);
        animGroup.add(latch);
        latchGeo.dispose();

        const pinGeo = new THREE.CylinderGeometry(0.0035 * S, 0.0035 * S, 0.040 * S, 8);
        pinGeo.rotateX(Math.PI * 0.5);
        for (const [pi, px] of [[1, -0.020 * S], [2, 0.020 * S]]) {
            const pin = makeMesh(`cinch_buckle_pin_${sideTag}_${pi}`, pinGeo, matAlloy);
            pin.position.set(sgn * (xStrapMid + px), yStrapTop + 0.006 * S, 0);
            animGroup.add(pin);
        }
        pinGeo.dispose();
    }

    // ---- 3. Front Spec Wrap + Tactical Spec Patch Decal (+Z) ----
    const zStrapOut = L.rCoilZ + L.rRope + L.strapPad;
    const zStrapIn = L.rInZ - L.rRope - L.strapPad;
    const zStrapMid = (zStrapOut + zStrapIn) * 0.5;

    const frontStrapPts = [
        [0, yStrapMid, zStrapOut],
        [0, yStrapTop - 0.012 * S, zStrapOut],
        [0, yStrapTop, zStrapOut - 0.012 * S],
        [0, yStrapTop + 0.002 * S, zStrapMid],
        [0, yStrapTop, zStrapIn + 0.012 * S],
        [0, yStrapTop - 0.012 * S, zStrapIn],
        [0, yStrapMid, zStrapIn],
        [0, yStrapBot + 0.012 * S, zStrapIn],
        [0, yStrapBot, zStrapIn + 0.012 * S],
        [0, yStrapBot, zStrapMid],
        [0, yStrapBot, zStrapOut - 0.012 * S],
        [0, yStrapBot + 0.012 * S, zStrapOut]
    ];
    const frontStrapGeo = makeTaperedTube(frontStrapPts, 0.016 * S, 24, 6, {
        closed: true, profile: 'strap', aspect: 0.34, widthHint: [1, 0, 0]
    });
    animGroup.add(markNamedPart(makeMesh('front_spec_strap', frontStrapGeo, matStrap)));
    frontStrapGeo.dispose();

    const patchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084 * S, 0.050 * S, 0.012 * S, 0.003 * S, 2, 2.4));
    const specPatchPlate = makeMesh('rope_spec_patch_plate', patchGeo, matRubber);
    specPatchPlate.position.set(0, yStrapMid + 0.004 * S, zStrapOut + 0.004 * S);
    markNamedPart(specPatchPlate);
    animGroup.add(specPatchPlate);
    patchGeo.dispose();

    mountSurfaceDecal('rope_spec_decal', specPatchPlate, matSpecDecal, [0.074 * S, 0.042 * S], {
        face: '+z', surfaceOffset: 0.0045
    });

    // ---- 4. Back Ergonomic Knurled Carry Handle & Rear Retention Band (-Z for Back-3/4 Polish) ----
    const rearStrapPts = frontStrapPts.map(([px, py, pz]) => [px, py, -pz]);
    const rearStrapGeo = makeTaperedTube(rearStrapPts, 0.016 * S, 24, 6, {
        closed: true, profile: 'strap', aspect: 0.34, widthHint: [1, 0, 0]
    });
    animGroup.add(markNamedPart(makeMesh('rear_retention_strap', rearStrapGeo, matStrap)));
    rearStrapGeo.dispose();

    const handlePts = [
        [-0.068 * S, yStrapMid, -(zStrapOut - 0.006 * S)],
        [-0.052 * S, yStrapMid, -(zStrapOut + 0.024 * S)],
        [0, yStrapMid, -(zStrapOut + 0.032 * S)],
        [0.052 * S, yStrapMid, -(zStrapOut + 0.024 * S)],
        [0.068 * S, yStrapMid, -(zStrapOut - 0.006 * S)]
    ];
    const handleGeo = makeTaperedTube(handlePts, [0.011 * S, 0.014 * S, 0.016 * S, 0.014 * S, 0.011 * S], 18, 8, {
        profile: 'round'
    });
    animGroup.add(markNamedPart(makeMesh('rear_carry_handle', handleGeo, matRubber)));
    handleGeo.dispose();

    const rivetGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.012 * S, 8);
    rivetGeo.rotateX(Math.PI * 0.5);
    for (const [ri, rx] of [[1, -0.058 * S], [2, 0.058 * S]]) {
        const rivet = makeMesh(`rear_handle_rivet_${ri}`, rivetGeo, matAccent);
        rivet.position.set(rx, yStrapMid, -(zStrapOut + 0.004 * S));
        animGroup.add(rivet);
    }
    rivetGeo.dispose();

    // ---- 5. Whipped Rope Tail, Stopper Knot & Heat-Shrink End Cap ----
    const topCoilY = L.rRope + (L.coilTurns - 1) * L.stepY;
    const tailPts = [
        [0.055 * S, topCoilY, L.rCoilZ * 0.88],
        [0.088 * S, topCoilY + 0.018 * S, L.rCoilZ * 0.72],
        [0.105 * S, topCoilY + 0.022 * S, L.rCoilZ * 0.42],
        [0.072 * S, topCoilY + 0.016 * S, L.rCoilZ * 0.20]
    ];
    const tailGeo = makeTaperedTube(tailPts, [L.rRope * 0.92, L.rRope * 0.88, L.rRope * 0.84, L.rRope * 0.80], 14, 8, {
        profile: 'round'
    });
    animGroup.add(markNamedPart(makeMesh('rope_whipped_tail', tailGeo, matRope)));
    tailGeo.dispose();

    const knotGeo = makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.15, scaleY: 0.86, scaleZ: 1.05, seed: 17 });
    const knotMesh = makeMesh('rope_stopper_knot', knotGeo, matRope);
    knotMesh.position.set(0.098 * S, topCoilY + 0.020 * S, L.rCoilZ * 0.54);
    markNamedPart(knotMesh);
    animGroup.add(knotMesh);
    knotGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.019 * S, 0.032 * S], [0.014 * S, 0.044 * S], [0, 0.046 * S]
    ], 10));
    const endCap = makeMesh('rope_heatshrink_cap', capGeo, matRubber);
    endCap.position.set(0.078 * S, topCoilY + 0.016 * S, L.rCoilZ * 0.24);
    endCap.rotation.set(-Math.PI * 0.44, 0.55, 0.42);
    animGroup.add(endCap);
    capGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0.017 * S, 0], [0.021 * S, 0.002 * S], [0.021 * S, 0.012 * S], [0.017 * S, 0.014 * S]
    ], 10));
    const ferrule = makeMesh('rope_tail_ferrule', ferruleGeo, matAccent);
    ferrule.position.copy(endCap.position);
    ferrule.rotation.copy(endCap.rotation);
    animGroup.add(ferrule);
    ferruleGeo.dispose();

    // ---- 6. Optional Structure Knob: Tactical Rappel Hardware Kit (Carabiners + Figure-8 + Chem-Light) ----
    if (hasRappelKit) {
        const buildCarabiner = (prefix, parentGroup, isLocking) => {
            const cPts = [
                [0, 0, 0],
                [-0.018 * S, -0.006 * S, 0],
                [-0.026 * S, -0.024 * S, 0],
                [-0.022 * S, -0.068 * S, 0],
                [-0.010 * S, -0.088 * S, 0],
                [0.010 * S, -0.088 * S, 0],
                [0.022 * S, -0.068 * S, 0],
                [0.022 * S, -0.022 * S, 0],
                [0.014 * S, -0.004 * S, 0]
            ];
            const spineGeo = makeTaperedTube(cPts, 0.0062 * S, 22, 8, { closed: true, profile: 'round' });
            const spineMesh = makeMesh(`${prefix}_spine`, spineGeo, matAlloy);
            markNamedPart(spineMesh);
            parentGroup.add(spineMesh);
            spineGeo.dispose();

            if (isLocking) {
                const sleeveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                    [0, -0.016 * S], [0.0095 * S, -0.016 * S], [0.0105 * S, -0.012 * S],
                    [0.0105 * S, 0.012 * S], [0.0095 * S, 0.016 * S], [0, 0.016 * S]
                ], 10));
                const sleeve = makeMesh(`${prefix}_lock_sleeve`, sleeveGeo, matAccent);
                sleeve.position.set(0.022 * S, -0.044 * S, 0);
                parentGroup.add(sleeve);
                sleeveGeo.dispose();
            }

            const hingePinGeo = new THREE.SphereGeometry(0.0068 * S, 8, 6);
            const hingePin = makeMesh(`${prefix}_gate_pin`, hingePinGeo, matAccent);
            hingePin.position.set(0.021 * S, -0.068 * S, 0);
            parentGroup.add(hingePin);
            hingePinGeo.dispose();
        };

        // Twin Forged D-Ring Anchors embedded into left & right cinch straps
        for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
            const dPts = [
                [0, -0.014 * S, 0],
                [0, 0.014 * S, 0],
                [sgn * 0.018 * S, 0.012 * S, 0],
                [sgn * 0.022 * S, 0, 0],
                [sgn * 0.018 * S, -0.012 * S, 0]
            ];
            const dRingGeo = makeTaperedTube(dPts, 0.0048 * S, 16, 6, { closed: true, profile: 'round' });
            const dRing = makeMesh(`strap_dring_${sideTag}`, dRingGeo, matAccent);
            dRing.position.set(sgn * (xStrapOut - 0.004 * S), yStrapMid + 0.018 * S, 0.016 * S);
            animGroup.add(dRing);
            dRingGeo.dispose();
        }

        // Left Hero Locking Carabiner (clipped to Left D-ring)
        const carabLGroup = makeGroup('hero_carabiner_l_group');
        carabLGroup.position.set(xStrapOut + 0.016 * S, yStrapMid + 0.014 * S, 0.022 * S);
        carabLGroup.rotation.set(0.10, -0.45, 0.14);
        animGroup.add(carabLGroup);
        buildCarabiner('hero_carabiner_l', carabLGroup, true);

        // Right Secondary Carabiner + Figure-8 Rappel Descender (clipped to Right D-ring)
        const carabRGroup = makeGroup('rappel_carabiner_r_group');
        carabRGroup.position.set(-(xStrapOut + 0.016 * S), yStrapMid + 0.026 * S, 0.022 * S);
        carabRGroup.rotation.set(0.08, 0.42, -0.16);
        animGroup.add(carabRGroup);
        buildCarabiner('rappel_carabiner_r', carabRGroup, false);

        const fig8Group = makeGroup('figure8_descender_group');
        fig8Group.position.set(0, -0.084 * S, 0.004 * S);
        fig8Group.rotation.set(-0.12, 0.18, 0.08);
        carabRGroup.add(fig8Group);

        const smallEyePts = [];
        for (let k = 0; k < 12; k++) {
            const a = (k / 12) * Math.PI * 2;
            smallEyePts.push([Math.cos(a) * 0.014 * S, -0.012 * S + Math.sin(a) * 0.014 * S, 0]);
        }
        const smallEyeGeo = makeTaperedTube(smallEyePts, 0.0058 * S, 18, 6, { closed: true, profile: 'round' });
        fig8Group.add(makeMesh('figure8_small_eye', smallEyeGeo, matAlloy));
        smallEyeGeo.dispose();

        const bigRingPts = [];
        for (let k = 0; k < 16; k++) {
            const a = (k / 16) * Math.PI * 2;
            bigRingPts.push([Math.cos(a) * 0.028 * S, -0.052 * S + Math.sin(a) * 0.028 * S, 0]);
        }
        const bigRingGeo = makeTaperedTube(bigRingPts, 0.0072 * S, 22, 8, { closed: true, profile: 'round' });
        fig8Group.add(markNamedPart(makeMesh('figure8_main_ring', bigRingGeo, matAlloy)));
        bigRingGeo.dispose();

        for (const [earTag, eSgn] of [['l', 1], ['r', -1]]) {
            const earPts = [
                [eSgn * 0.026 * S, -0.042 * S, 0],
                [eSgn * 0.042 * S, -0.036 * S, 0.002 * S],
                [eSgn * 0.046 * S, -0.046 * S, 0.002 * S]
            ];
            const earGeo = makeTaperedTube(earPts, [0.0068 * S, 0.0062 * S, 0.0048 * S], 10, 6, { profile: 'round' });
            fig8Group.add(makeMesh(`figure8_horn_ear_${earTag}`, earGeo, matAccent));
            earGeo.dispose();
        }

        // Tactical Chem-Light Strobe clipped to Left Cinch Strap (Localized Night Accent <= 10%)
        const chemGroup = makeGroup('tactical_chemlight_group');
        chemGroup.position.set(xStrapOut + 0.013 * S, yStrapMid, -0.028 * S);
        chemGroup.rotation.set(0.06, 0, -0.08);
        animGroup.add(chemGroup);

        const chemLen = Math.min(L.stackH * 0.72, 0.115 * S);
        const chemCoreGeo = makeLatheProfile([
            [0, -chemLen * 0.42], [0.0068 * S, -chemLen * 0.42],
            [0.0068 * S, chemLen * 0.38], [0, chemLen * 0.38]
        ], 10);
        chemGroup.add(markNamedPart(makeMesh('chemlight_emissive_core', chemCoreGeo, matChemCore, false)));
        chemCoreGeo.dispose();

        const chemShellGeo = makeLatheProfile([
            [0, -chemLen * 0.48], [0.0102 * S, -chemLen * 0.48],
            [0.0102 * S, chemLen * 0.44], [0, chemLen * 0.46]
        ], 12);
        chemGroup.add(makeMesh('chemlight_outer_shell', chemShellGeo, matChemShell, false));
        chemShellGeo.dispose();

        const chemCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, chemLen * 0.38], [0.0118 * S, chemLen * 0.38],
            [0.0118 * S, chemLen * 0.56], [0.0075 * S, chemLen * 0.62], [0, chemLen * 0.62]
        ], 10));
        chemGroup.add(makeMesh('chemlight_end_cap', chemCapGeo, matRubber));
        chemCapGeo.dispose();

        const chemClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.024 * S, 0.003 * S, 1, 2.3));
        const chemClip = makeMesh('chemlight_strap_clip', chemClipGeo, matStrap);
        chemClip.position.set(-0.008 * S, 0, 0);
        chemGroup.add(chemClip);
        chemClipGeo.dispose();
    }

    // ---- 7. Standard Hardware Socket & Physics Collider ----
    addSocket('pickup_center', animGroup, [0, L.stackH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_tactical_rope', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}