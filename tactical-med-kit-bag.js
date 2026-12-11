// Asset: tactical_med_kit_bag | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Tactical field trauma med kit bag with MOLLE webbing, sculpted cross patch, optional side trauma pouches, shoulder sling & night beacon.

export const meta = {
    id: 'tactical_med_kit_bag',
    name: 'Tactical Med Kit Bag',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_medkit', 'tactical_gear'],
    sceneTags: ['medkit', 'tactical', 'bag', 'first_aid', 'loot', 'pickup', 'military', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_tac', options: ['olive_tac', 'rescue_red', 'urban_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bagWidth: { type: 'number', group: 'proportion', default: 0.46, min: 0.38, max: 0.56, step: 0.03 },
        hasSidePouches: { type: 'boolean', group: 'structure', default: true },
        hasShoulderStrap: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Field Trauma Bag', values: { colorway: 'olive_tac', accentColor: '', bagWidth: 0.46, hasSidePouches: true, hasShoulderStrap: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'IFAK Compact Pouch', values: { colorway: 'urban_slate', accentColor: '', bagWidth: 0.38, hasSidePouches: false, hasShoulderStrap: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Heavy Squad Med Pack', values: { colorway: 'rescue_red', accentColor: '', bagWidth: 0.54, hasSidePouches: true, hasShoulderStrap: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night Beacon Medkit', values: { colorway: 'urban_slate', accentColor: '#00E5FF', bagWidth: 0.49, hasSidePouches: true, hasShoulderStrap: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Sling-Only Rescue Kit', values: { colorway: 'rescue_red', accentColor: '#FF3B6B', bagWidth: 0.43, hasSidePouches: false, hasShoulderStrap: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['tactical_ammo_crate', 'field_stim_injector', 'combat_utility_belt', 'emergency_flare_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_tac', 'rescue_red', 'urban_slate'], 'olive_tac');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bagWidth = clamp(options.bagWidth, 0.38, 0.56, 0.46);
    const hasSidePouches = options.hasSidePouches !== undefined ? Boolean(options.hasSidePouches) : true;
    const hasShoulderStrap = options.hasShoulderStrap !== undefined ? Boolean(options.hasShoulderStrap) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bagWidth, hasSidePouches, hasShoulderStrap, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        olive_tac: {
            fabric: '#4B5E47',
            lidFabric: '#3F503C',
            rubber: '#2A2F36',
            webbing: '#7E7259',
            patchBg: '#C93B4B',
            cross: '#F4F7FA',
            hardware: '#6B7480',
            brass: '#D4A24C',
            led: '#2EE6A6'
        },
        rescue_red: {
            fabric: '#C93B4B',
            lidFabric: '#B22E3D',
            rubber: '#2B3038',
            webbing: '#39404A',
            patchBg: '#F4F7FA',
            cross: '#C93B4B',
            hardware: '#B8C4D0',
            brass: '#D4A24C',
            led: '#FF9E2C'
        },
        urban_slate: {
            fabric: '#454F5E',
            lidFabric: '#38414E',
            rubber: '#252A30',
            webbing: '#596370',
            patchBg: '#D93848',
            cross: '#F4F7FA',
            hardware: '#9AA6B4',
            brass: '#D4A24C',
            led: '#00E5FF'
        }
    };

    const pal = PALETTES[colorway] || PALETTES.olive_tac;
    const ledHex = resolveHex(accentColor, pal.led);
    const patchHex = resolveHex(accentColor, pal.patchBg);

    const W = bagWidth * S;
    const D = 0.235 * S;
    const footH = 0.016 * S;
    const baseH = 0.044 * S;
    const bodyH = 0.210 * S;
    const lidH = 0.070 * S;
    const baseY = footH * 0.5 + baseH * 0.5;
    const bodyY = footH * 0.5 + baseH + bodyH * 0.5 - 0.010 * S;
    const seamY = bodyY + bodyH * 0.5 - 0.004 * S;
    const lidY = seamY + lidH * 0.44;
    const lidTopY = lidY + lidH * 0.5;
    const frontPocketW = W * 0.60;
    const frontPocketH = bodyH * 0.70;
    const frontPocketD = 0.056 * S;
    const frontPocketZ = D * 0.5 + frontPocketD * 0.5 - 0.012 * S;
    const frontPocketOuterZ = frontPocketZ + frontPocketD * 0.5;

    const L = strictLayout({
        S, W, D, footH, baseH, bodyH, lidH, baseY, bodyY, seamY, lidY, lidTopY,
        frontPocketW, frontPocketH, frontPocketD, frontPocketZ, frontPocketOuterZ,
        pouchW: 0.068 * S,
        pouchH: bodyH * 0.74,
        pouchD: D * 0.58,
        strapW: 0.032 * S,
        rBeacon: 0.018 * S,
        rVial: 0.014 * S,
        rRing: 0.020 * S,
        rHandle: 0.014 * S,
        hasSidePouches,
        hasShoulderStrap
    });

    const matFabric = makeMat('mat_medkit_fabric', 'primary_surface', {
        color: pal.fabric, roughness: 0.84, metalness: 0.02,
        microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matLidFabric = makeMat('mat_medkit_lid', 'primary_surface', {
        color: pal.lidFabric, roughness: 0.80, metalness: 0.02,
        microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matRubber = makeMat('mat_medkit_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.70, metalness: 0.04, microKind: 'rubber'
    });
    const matWebbing = makeMat('mat_medkit_webbing', 'cloth_accent', {
        color: pal.webbing, roughness: 0.88, metalness: 0.0, microKind: 'cloth'
    });
    const matPatch = makeMat('mat_medkit_patch', 'cloth_accent', {
        color: patchHex, roughness: 0.76, metalness: 0.02, microKind: 'cloth'
    });
    const matCross = makeMat('mat_medkit_cross', 'primary_surface', {
        color: pal.cross, roughness: 0.44, metalness: 0.04
    });
    const matHardware = makeMat('mat_medkit_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_medkit_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_medkit_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
    });
    const matBeacon = makeMat('mat_medkit_beacon', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.05,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.30,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matFrontDecal = makeCanvasDecal('mat_medkit_front_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(28, 33, 40, 0.92)';
        ctx.fillRect(10, 14, w - 20, h - 28);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(16, 20, w - 32, h - 40);
        ctx.fillStyle = '#E04352';
        ctx.fillRect(30, 38, 44, 14);
        ctx.fillRect(45, 23, 14, 44);
        ctx.fillStyle = '#F4F7FA';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('IFAK-09 // MED', 92, h * 0.42, w - 120);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('TRAUMA RESPONSE UNIT', 92, h * 0.72, w - 120);
    }, { width: 512, height: 128, roughness: 0.46, metalness: 0.06, transparent: true });

    const matBackDecal = makeCanvasDecal('mat_medkit_back_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(32, 37, 44, 0.94)';
        ctx.fillRect(12, 12, w - 24, h - 24);
        ctx.strokeStyle = '#9AA6B4';
        ctx.lineWidth = 5;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#F4F7FA';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('O-NEG // TAC-MED', w * 0.5, h * 0.38, w - 56);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('LOT 2026-K9  SEALED', w * 0.5, h * 0.72, w - 56);
    }, { width: 512, height: 160, roughness: 0.52, metalness: 0.04, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_tac;
        const glow = rHex(applied.accentColor, p.led);
        const patch = rHex(applied.accentColor, p.patchBg);
        if (matByName.mat_medkit_fabric) matByName.mat_medkit_fabric.color.set(p.fabric);
        if (matByName.mat_medkit_lid) matByName.mat_medkit_lid.color.set(p.lidFabric);
        if (matByName.mat_medkit_webbing) matByName.mat_medkit_webbing.color.set(p.webbing);
        if (matByName.mat_medkit_patch) matByName.mat_medkit_patch.color.set(patch);
        if (matByName.mat_medkit_cross) matByName.mat_medkit_cross.color.set(p.cross);
        if (matByName.mat_medkit_hardware) matByName.mat_medkit_hardware.color.set(p.hardware);
        if (matByName.mat_medkit_beacon) {
            matByName.mat_medkit_beacon.color.set(glow);
            setDayEmissive(matByName.mat_medkit_beacon, glow, 0.30);
            setNightEmissive(matByName.mat_medkit_beacon, glow, 1.45);
        }
    });

    // ---- 1. Primary Massing: Skid Base, Feet, Main Body, Zipper Track & Clamshell Lid ----
    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.018 * S, L.baseH, L.D + 0.018 * S, 0.014 * S, 2, 2.35));
    const skidMesh = markNamedPart(makeMesh('medkit_skid_base', skidGeo, matRubber));
    skidMesh.position.set(0, L.baseY, 0);
    animGroup.add(skidMesh);
    skidGeo.dispose();

    const footGeo = makeRoundedBox(0.056 * S, L.footH, 0.046 * S, 0.005 * S, 1, 2.2);
    const footCoords = [
        [-L.W * 0.38, -L.D * 0.34],
        [L.W * 0.38, -L.D * 0.34],
        [-L.W * 0.38, L.D * 0.34],
        [L.W * 0.38, L.D * 0.34]
    ];
    for (let i = 0; i < footCoords.length; i++) {
        const [fx, fz] = footCoords[i];
        const foot = makeMesh(`medkit_rubber_foot_${i + 1}`, footGeo, matRubber);
        foot.position.set(fx, L.footH * 0.5, fz);
        animGroup.add(foot);
    }
    footGeo.dispose();

    const bodyGeo = makeRoundedBox(L.W, L.bodyH, L.D, 0.026 * S, 2, 2.42, 0.96);
    const bodyMesh = markNamedPart(makeMesh('medkit_main_body', bodyGeo, matFabric));
    bodyMesh.position.set(0, L.bodyY, 0);
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    const zipTrackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.022 * S, 0.018 * S, L.D + 0.022 * S, 0.006 * S, 1, 2.2));
    const zipTrack = markNamedPart(makeMesh('medkit_zipper_track', zipTrackGeo, matRubber));
    zipTrack.position.set(0, L.seamY, 0);
    animGroup.add(zipTrack);
    zipTrackGeo.dispose();

    const lidGeo = makeRoundedBox(L.W + 0.006 * S, L.lidH, L.D + 0.006 * S, 0.024 * S, 2, 2.48, 0.90);
    const lidMesh = markNamedPart(makeMesh('medkit_top_lid', lidGeo, matLidFabric));
    lidMesh.position.set(0, L.lidY, 0);
    animGroup.add(lidMesh);
    lidGeo.dispose();

    // Twin front zipper pull tabs with high-vis cord pulls
    const zipSliderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.2));
    const zipPullGeo = makeRoundedBox(0.014 * S, 0.032 * S, 0.008 * S, 0.003 * S, 1, 2.3);
    for (const [idx, sx] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const px = sx * L.W * 0.42;
        const pz = L.D * 0.5 + 0.014 * S;
        const slider = makeMesh(`medkit_zip_slider_${tag}`, zipSliderGeo, matHardware);
        slider.position.set(px, L.seamY, pz);
        animGroup.add(slider);

        const pull = makeMesh(`medkit_zip_pull_${tag}`, zipPullGeo, matPatch);
        pull.position.set(px, L.seamY - 0.018 * S, pz + 0.006 * S);
        pull.rotation.x = -0.22;
        animGroup.add(pull);
    }
    zipSliderGeo.dispose();
    zipPullGeo.dispose();

    // ---- 2. Front Hero Face (+Z): Admin Pocket, Sculpted Medical Cross, Compression Straps & Decal ----
    const pocketGeo = makeRoundedBox(L.frontPocketW, L.frontPocketH, L.frontPocketD, 0.016 * S, 2, 2.38);
    const pocketMesh = markNamedPart(makeMesh('medkit_front_pocket', pocketGeo, matLidFabric));
    pocketMesh.position.set(0, L.bodyY - 0.006 * S, L.frontPocketZ);
    animGroup.add(pocketMesh);
    pocketGeo.dispose();

    const patchSize = Math.min(L.frontPocketW * 0.44, L.frontPocketH * 0.70);
    const patchGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        patchSize, patchSize, 0.014 * S, 0.008 * S, 0.004 * S, 0.003 * S, { upAxis: '+z' }
    ));
    const patchMesh = markNamedPart(makeMesh('medkit_cross_patch', patchGeo, matPatch));
    patchMesh.position.set(0, L.bodyY - 0.006 * S, L.frontPocketOuterZ + 0.003 * S);
    animGroup.add(patchMesh);
    patchGeo.dispose();

    // Single watertight 12-vertex beveled medical cross (zero self-intersection / zero Z-fighting)
    const cArm = patchSize * 0.34;
    const cHalf = patchSize * 0.125;
    const crossPts = [
        [-cHalf, cArm], [cHalf, cArm], [cHalf, cHalf], [cArm, cHalf],
        [cArm, -cHalf], [cHalf, -cHalf], [cHalf, -cArm], [-cHalf, -cArm],
        [-cHalf, -cHalf], [-cArm, -cHalf], [-cArm, cHalf], [-cHalf, cHalf]
    ];
    const crossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crossPts, 0.010 * S, 0.0022 * S, { axis: 'z', bevelSegments: 2 }));
    const crossMesh = markNamedPart(makeMesh('medkit_medical_cross', crossGeo, matCross));
    crossMesh.position.set(0, L.bodyY - 0.006 * S, L.frontPocketOuterZ + 0.010 * S);
    animGroup.add(crossMesh);
    crossGeo.dispose();

    // Front lid identification decal
    mountSurfaceDecal('medkit_front_id_decal', lidMesh, matFrontDecal, [L.W * 0.56, L.lidH * 0.58], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0]
    });

    // Twin front-to-back tactical compression straps with chunky quick-release buckles
    const strapOffsetX = L.W * 0.35;
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.strapW * 1.24, 0.044 * S, 0.018 * S, 0.004 * S, 1, 2.25));
    const keeperGeo = makeRoundedBox(L.strapW * 1.18, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.2);
    const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (const [idx, sx] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const x = sx * strapOffsetX;
        const zFront = L.D * 0.5 + 0.018 * S;
        const zBack = -(L.D * 0.5 + 0.018 * S);
        const yBot = L.baseY + L.baseH * 0.25;
        const yTop = L.lidTopY + 0.010 * S;
        const strapPts = [
            [x, yBot, zFront],
            [x, L.seamY, zFront + 0.004 * S],
            [x, yTop - 0.008 * S, L.D * 0.44],
            [x, yTop, 0],
            [x, yTop - 0.008 * S, -L.D * 0.44],
            [x, L.seamY, zBack - 0.004 * S],
            [x, yBot, zBack]
        ];
        const strapGeo = makeTaperedTube(strapPts, L.strapW * 0.5, 18, 6, { profile: 'strap', aspect: 0.28, normalHint: [0, 1, 0] });
        animGroup.add(makeMesh(`medkit_comp_strap_${tag}`, strapGeo, matWebbing));
        strapGeo.dispose();

        const buckle = markNamedPart(makeMesh(`medkit_front_buckle_${tag}`, buckleGeo, matHardware));
        buckle.position.set(x, L.bodyY + 0.018 * S, zFront + 0.006 * S);
        animGroup.add(buckle);

        const keeper = makeMesh(`medkit_strap_keeper_${tag}`, keeperGeo, matRubber);
        keeper.position.set(x, L.bodyY - 0.036 * S, zFront + 0.005 * S);
        animGroup.add(keeper);

        const rivet = makeMesh(`medkit_buckle_rivet_${tag}`, rivetGeo, matBrass);
        rivet.position.set(x, L.bodyY + 0.018 * S, zFront + 0.016 * S);
        animGroup.add(rivet);
    }
    buckleGeo.dispose();
    keeperGeo.dispose();
    rivetGeo.dispose();

    // ---- 3. Top-Down View (+Y): Grab Handle, Bungee Lashing & Asymmetric Night Beacon (core_pivot) ----
    const handleSpan = L.W * 0.34;
    const handleArchPts = [
        [-handleSpan * 0.5, L.lidTopY - 0.008 * S, 0],
        [-handleSpan * 0.42, L.lidTopY + 0.038 * S, 0],
        [0, L.lidTopY + 0.048 * S, 0],
        [handleSpan * 0.42, L.lidTopY + 0.038 * S, 0],
        [handleSpan * 0.5, L.lidTopY - 0.008 * S, 0]
    ];
    const handleStrapGeo = makeTaperedTube(handleArchPts, L.rHandle * 0.72, 14, 6, { profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0] });
    animGroup.add(markNamedPart(makeMesh('medkit_handle_strap', handleStrapGeo, matWebbing)));
    handleStrapGeo.dispose();

    const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(handleSpan * 0.54, 0.026 * S, 0.032 * S, 0.009 * S, 2, 2.4));
    const gripMesh = markNamedPart(makeMesh('medkit_handle_grip', gripGeo, matRubber));
    gripMesh.position.set(0, L.lidTopY + 0.046 * S, 0);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const anchorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.016 * S, 0.040 * S, 0.004 * S, 1, 2.2));
    for (const [idx, sx] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const anchor = makeMesh(`medkit_handle_anchor_${tag}`, anchorGeo, matHardware);
        anchor.position.set(sx * handleSpan * 0.5, L.lidTopY + 0.002 * S, 0);
        animGroup.add(anchor);
    }
    anchorGeo.dispose();

    // Top-right asymmetric tactical medical status beacon (core_pivot)
    const beaconX = -L.W * 0.34;
    const beaconZ = L.D * 0.24;
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [beaconX, L.lidTopY, beaconZ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    });

    const beaconBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S], [L.rBeacon * 1.25, -0.008 * S], [L.rBeacon * 1.25, 0.010 * S],
        [L.rBeacon * 1.05, 0.016 * S], [0, 0.016 * S]
    ], 14));
    corePivot.add(markNamedPart(makeMesh('medkit_beacon_housing', beaconBaseGeo, matHardware)));
    beaconBaseGeo.dispose();

    const beaconCoreGeo = makeLatheProfile([
        [0, 0.012 * S], [L.rBeacon * 0.68, 0.012 * S], [L.rBeacon * 0.56, 0.028 * S], [0, 0.032 * S]
    ], 12);
    corePivot.add(markNamedPart(makeMesh('medkit_beacon_core', beaconCoreGeo, matBeacon, false)));
    beaconCoreGeo.dispose();

    const beaconLensGeo = makeLatheProfile([
        [0, 0.014 * S], [L.rBeacon * 0.96, 0.014 * S], [L.rBeacon * 0.88, 0.032 * S], [0, 0.040 * S]
    ], 14);
    corePivot.add(makeMesh('medkit_beacon_lens', beaconLensGeo, matGlass, false));
    beaconLensGeo.dispose();

    // ---- 4. Back 3/4 View (-Z): Padded Back Cushion, MOLLE Webbing Strips & Unit ID Decal ----
    const backPadGeo = makeRoundedBox(L.W * 0.86, L.bodyH * 0.82, 0.022 * S, 0.008 * S, 2, 2.35);
    const backPadMesh = markNamedPart(makeMesh('medkit_back_pad', backPadGeo, matRubber));
    backPadMesh.position.set(0, L.bodyY, -(L.D * 0.5 + 0.004 * S));
    animGroup.add(backPadMesh);
    backPadGeo.dispose();

    const molleBarGeo = makeRoundedBox(L.W * 0.78, 0.020 * S, 0.010 * S, 0.003 * S, 1, 2.2);
    const molleLoopGeo = makeRoundedBox(0.010 * S, 0.024 * S, 0.013 * S, 0.002 * S, 1, 2.2);
    for (let r = 0; r < 3; r++) {
        const my = L.bodyY - L.bodyH * 0.24 + r * L.bodyH * 0.24;
        const bar = makeMesh(`medkit_back_molle_${r + 1}`, molleBarGeo, matWebbing);
        bar.position.set(0, my, -(L.D * 0.5 + 0.016 * S));
        animGroup.add(bar);
        for (const [ki, kx] of [-L.W * 0.22, 0, L.W * 0.22].entries()) {
            const loop = makeMesh(`medkit_molle_keeper_${r + 1}_${ki + 1}`, molleLoopGeo, matHardware);
            loop.position.set(kx, my, -(L.D * 0.5 + 0.017 * S));
            animGroup.add(loop);
        }
    }
    molleBarGeo.dispose();
    molleLoopGeo.dispose();

    mountSurfaceDecal('medkit_back_id_decal', lidMesh, matBackDecal, [L.W * 0.52, L.lidH * 0.56], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0]
    });

    // ---- 5. Conditional Structure: Asymmetric Side Trauma Pouches & Stim Vials ----
    if (L.hasSidePouches) {
        // Left side (+X): Trauma pouch + twin glowing auto-injector stim vials
        const pouchX = L.W * 0.5 + L.pouchW * 0.5 - 0.010 * S;
        const pouchGeo = makeRoundedBox(L.pouchW, L.pouchH, L.pouchD, 0.014 * S, 2, 2.35);
        const pouchL = markNamedPart(makeMesh('medkit_side_pouch_l', pouchGeo, matLidFabric));
        pouchL.position.set(pouchX, L.bodyY - 0.006 * S, 0);
        animGroup.add(pouchL);
        pouchGeo.dispose();

        const pouchFlapGeo = makeRoundedBox(L.pouchW + 0.008 * S, 0.032 * S, L.pouchD + 0.008 * S, 0.008 * S, 1, 2.3);
        const pouchFlap = makeMesh('medkit_side_pouch_flap_l', pouchFlapGeo, matWebbing);
        pouchFlap.position.set(pouchX + 0.002 * S, L.bodyY + L.pouchH * 0.42, 0);
        animGroup.add(pouchFlap);
        pouchFlapGeo.dispose();

        const vialGeo = makeLatheProfile([
            [0, 0], [L.rVial, 0], [L.rVial, 0.082 * S], [L.rVial * 0.72, 0.094 * S], [0, 0.098 * S]
        ], 12);
        const vialBandGeo = makeLatheProfile([
            [L.rVial * 0.96, 0.056 * S], [L.rVial * 1.08, 0.056 * S],
            [L.rVial * 1.08, 0.074 * S], [L.rVial * 0.96, 0.074 * S]
        ], 12);
        const loopGeo = makeRoundedBox(0.018 * S, 0.022 * S, L.rVial * 2.5, 0.004 * S, 1, 2.2);
        for (const [vi, vz] of [-0.024 * S, 0.024 * S].entries()) {
            const vx = pouchX + L.pouchW * 0.5 + L.rVial * 0.75;
            const vy = L.bodyY - 0.048 * S;
            const vial = makeMesh(`medkit_stim_vial_${vi + 1}`, vialGeo, matHardware);
            vial.position.set(vx, vy, vz);
            animGroup.add(vial);

            const band = makeMesh(`medkit_stim_glow_${vi + 1}`, vialBandGeo, matBeacon, false);
            band.position.set(vx, vy, vz);
            animGroup.add(band);

            const loop = makeMesh(`medkit_stim_loop_${vi + 1}`, loopGeo, matRubber);
            loop.position.set(vx - 0.006 * S, vy + 0.036 * S, vz);
            animGroup.add(loop);
        }
        vialGeo.dispose();
        vialBandGeo.dispose();
        loopGeo.dispose();

        // Right side (-X): CAT Tourniquet holster + windlass rod + trauma shears handle
        const tqX = -(L.W * 0.5 + 0.028 * S);
        const holsterGeo = makeRoundedBox(0.056 * S, L.pouchH * 0.88, L.pouchD * 0.82, 0.012 * S, 2, 2.3);
        const holsterR = markNamedPart(makeMesh('medkit_tq_holster_r', holsterGeo, matRubber));
        holsterR.position.set(tqX, L.bodyY - 0.008 * S, 0);
        animGroup.add(holsterR);
        holsterGeo.dispose();

        const tqRollGeo = makeRoundedBox(0.034 * S, L.pouchH * 0.76, 0.044 * S, 0.010 * S, 2, 2.3);
        const tqRoll = makeMesh('medkit_tq_roll_r', tqRollGeo, matPatch);
        tqRoll.position.set(tqX - 0.014 * S, L.bodyY + 0.006 * S, 0.014 * S);
        animGroup.add(tqRoll);
        tqRollGeo.dispose();

        const windlassGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.048 * S], [0.007 * S, -0.048 * S], [0.007 * S, 0.048 * S], [0, 0.048 * S]
        ], 10));
        const windlass = makeMesh('medkit_tq_windlass_r', windlassGeo, matHardware);
        windlass.position.set(tqX - 0.032 * S, L.bodyY + 0.012 * S, 0.014 * S);
        windlass.rotation.x = 0.24;
        animGroup.add(windlass);
        windlassGeo.dispose();

        const shearsGeo = makeRoundedBox(0.018 * S, 0.056 * S, 0.034 * S, 0.006 * S, 1, 2.3);
        const shears = makeMesh('medkit_trauma_shears_r', shearsGeo, matBrass);
        shears.position.set(tqX - 0.008 * S, L.bodyY + L.pouchH * 0.44, -0.024 * S);
        shears.rotation.z = 0.16;
        animGroup.add(shears);
        shearsGeo.dispose();
    }

    // ---- 6. Conditional Structure: Shoulder Sling Strap, D-Rings & Carabiners ----
    if (L.hasShoulderStrap) {
        const ringY = L.seamY - 0.012 * S;
        const tabGeo = makeRoundedBox(0.024 * S, 0.032 * S, 0.042 * S, 0.005 * S, 1, 2.2);
        const ringGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing, 0.0045 * S, 8, 16));
        const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.032 * S, 0.022 * S, 0.004 * S, 1, 2.2));
        for (const [idx, sx] of [-1, 1].entries()) {
            const tag = idx === 0 ? 'r' : 'l';
            const sideX = sx * (L.W * 0.5 + 0.006 * S);
            const tab = makeMesh(`medkit_sling_tab_${tag}`, tabGeo, matWebbing);
            tab.position.set(sideX, ringY, -0.028 * S);
            animGroup.add(tab);

            const dRing = markNamedPart(makeMesh(`medkit_dring_${tag}`, ringGeo, matHardware));
            dRing.position.set(sideX + sx * 0.016 * S, ringY, -0.028 * S);
            dRing.rotation.y = Math.PI * 0.5;
            animGroup.add(dRing);

            const clip = makeMesh(`medkit_carabiner_${tag}`, clipGeo, matBrass);
            clip.position.set(sideX + sx * 0.028 * S, ringY - 0.018 * S, -0.032 * S);
            animGroup.add(clip);
        }
        tabGeo.dispose();
        ringGeo.dispose();
        clipGeo.dispose();

        // Draped sling wrapping cleanly behind the back pad (strictly above floor y >= 0.06 * S)
        const slingOuterX = L.W * 0.5 + (L.hasSidePouches ? L.pouchW + 0.026 * S : 0.046 * S);
        const slingBackZ = -(L.D * 0.5 + 0.044 * S);
        const slingPts = [
            [-(L.W * 0.5 + 0.034 * S), ringY - 0.024 * S, -0.032 * S],
            [-slingOuterX, ringY - 0.056 * S, -L.D * 0.36],
            [-L.W * 0.36, L.baseY + 0.048 * S, slingBackZ],
            [0, L.baseY + 0.036 * S, slingBackZ - 0.014 * S],
            [L.W * 0.36, L.baseY + 0.048 * S, slingBackZ],
            [slingOuterX, ringY - 0.056 * S, -L.D * 0.36],
            [L.W * 0.5 + 0.034 * S, ringY - 0.024 * S, -0.032 * S]
        ];
        const slingGeo = makeTaperedTube(slingPts, L.strapW * 0.52, 24, 6, { profile: 'strap', aspect: 0.24, normalHint: [0, 1, 0] });
        animGroup.add(markNamedPart(makeMesh('medkit_shoulder_sling', slingGeo, matWebbing)));
        slingGeo.dispose();

        const slingPadGeo = makeRoundedBox(0.115 * S, 0.038 * S, 0.018 * S, 0.007 * S, 2, 2.35);
        const slingPad = makeMesh('medkit_sling_pad', slingPadGeo, matRubber);
        slingPad.position.set(0, L.baseY + 0.038 * S, slingBackZ - 0.016 * S);
        animGroup.add(slingPad);
        slingPadGeo.dispose();
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('pickup_center', animGroup, [0, L.bodyY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('handle_grip', animGroup, [0, L.lidTopY + 0.046 * S, 0], [0, 0, 0], { provides: 'prop_small' });
    addAutoCollider(animGroup, { name: 'col_medkit_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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