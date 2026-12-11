// Asset: tactical_climbing_line | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Coiled dynamic kernmantle climbing rope with forged D-ring carabiner, figure-8 descender, tactical beacon & optional 3-prong anchor hook.

export const meta = {
    id: 'tactical_climbing_line',
    name: 'Tactical Climbing Line',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tactical_gear', 'climbing_equipment'],
    sceneTags: ['tactical', 'climbing', 'rope', 'carabiner', 'loot', 'pickup', 'survival', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_olive', options: ['ranger_olive', 'rescue_orange', 'stealth_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilTurns: { type: 'number', group: 'proportion', default: 4, min: 3, max: 5, step: 1 },
        hasAnchorHook: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Recon Line', values: { colorway: 'ranger_olive', accentColor: '', coilTurns: 4, hasAnchorHook: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Rappelling Coil', values: { colorway: 'stealth_ops', accentColor: '', coilTurns: 3, hasAnchorHook: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Rescue Rig', values: { colorway: 'rescue_orange', accentColor: '', coilTurns: 5, hasAnchorHook: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Ops Strobe Line', values: { colorway: 'stealth_ops', accentColor: '#00E5FF', coilTurns: 4, hasAnchorHook: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Alpine Utility Coil', values: { colorway: 'rescue_orange', accentColor: '#FF9E2C', coilTurns: 5, hasAnchorHook: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['tactical_grappling_launcher', 'tactical_med_kit', 'tactical_supply_crate', 'tactical_field_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeBeveledExtrude, makeStrutBetween, makeSkinnedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferPropVfxRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_olive', 'rescue_orange', 'stealth_ops'], 'ranger_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilTurns = clampInt(options.coilTurns, 3, 5, 4);
    const hasAnchorHook = options.hasAnchorHook !== undefined ? Boolean(options.hasAnchorHook) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, coilTurns, hasAnchorHook, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: 'rare',
        hostRoleTrack: 'ranger_assassin'
    });

    const PALETTES = {
        ranger_olive: {
            rope: '#4B5D3F',
            webbing: '#9B7B52',
            rubber: '#343A42',
            alloy: '#5A636E',
            lock: '#D4A24C',
            strobe: '#FF9E2C',
            tagBg: '#2C332B',
            tagText: '#E8DFC8'
        },
        rescue_orange: {
            rope: '#D95B2B',
            webbing: '#3A414A',
            rubber: '#2B3038',
            alloy: '#B8C4D0',
            lock: '#D4A24C',
            strobe: '#00E5FF',
            tagBg: '#232830',
            tagText: '#FFF6E5'
        },
        stealth_ops: {
            rope: '#323842',
            webbing: '#4D5663',
            rubber: '#22262E',
            alloy: '#6C7582',
            lock: '#C93B4B',
            strobe: '#00E5FF',
            tagBg: '#1C2026',
            tagText: '#D8E2EC'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_olive;
    const accentHex = resolveHex(accentColor, pal.strobe);

    const baseH = 0.018 * S;
    const rRope = 0.024 * S;
    const stepY = rRope * 1.66;
    const coilTopY = baseH + rRope * 0.85 + (coilTurns - 1) * stepY + rRope;

    const L = strictLayout({
        S,
        coilTurns,
        baseH,
        rCoil: 0.168 * S,
        rCoilZ: 0.148 * S,
        rRope,
        stepY,
        coilTopY,
        rBaseOut: 0.194 * S,
        rBaseIn: 0.118 * S,
        strapW: 0.034 * S,
        strapThick: 0.008 * S,
        tagW: 0.068 * S,
        tagH: 0.036 * S,
        tagD: 0.009 * S,
        rLock: 0.012 * S,
        rBeacon: 0.022 * S,
        rShaft: 0.014 * S,
        hookLen: 0.195 * S
    });

    const matRope = makeMat('mat_rope_main', 'cloth_accent', {
        color: pal.rope,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'woven_basket',
        weathering: roleProfile.weatheringPreset
    });
    const matWebbing = makeMat('mat_webbing_strap', 'primary_surface', {
        color: pal.webbing,
        roughness: 0.78,
        metalness: 0.03,
        microKind: 'cloth_fold'
    });
    const matRubber = makeMat('mat_rubber_base', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.70,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matAlloy = makeMat('mat_alloy_hardware', 'metal_hardware', {
        color: pal.alloy,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microKind: 'metal'
    });
    const matLock = makeMat('mat_anodized_lock', 'metal_hardware', {
        color: pal.lock,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90,
        microKind: 'knurled_grip'
    });
    const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
        color: accentHex,
        roughness: 0.14,
        metalness: 0.10,
        emissive: accentHex,
        emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: accentHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: accentHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matBeaconLens = makeMat('mat_beacon_lens', 'glass_clear', {
        color: '#D8F3FF',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.42,
        side: THREE.FrontSide,
        depthWrite: false
    });

    const matSpecDecal = makeCanvasDecal('mat_spec_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.tagBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.lock;
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = pal.lock;
        ctx.fillRect(16, 16, 14, h - 32);
        ctx.fillStyle = pal.tagText;
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('TAC-LINE 11MM', 40, h * 0.36, w - 54);
        ctx.fillStyle = accentHex;
        ctx.font = 'bold 24px monospace';
        ctx.fillText('24 kN  STATIC', 40, h * 0.72, w - 54);
    }, {
        width: 256,
        height: 128,
        roughness: 0.62,
        metalness: 0.04,
        transparent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
        const g = rHex(applied.accentColor, p.strobe);
        if (matByName.mat_rope_main) matByName.mat_rope_main.color.set(p.rope);
        if (matByName.mat_webbing_strap) matByName.mat_webbing_strap.color.set(p.webbing);
        if (matByName.mat_rubber_base) matByName.mat_rubber_base.color.set(p.rubber);
        if (matByName.mat_alloy_hardware) matByName.mat_alloy_hardware.color.set(p.alloy);
        if (matByName.mat_anodized_lock) matByName.mat_anodized_lock.color.set(p.lock);
        if (matByName.mat_beacon_core) {
            matByName.mat_beacon_core.color.set(g);
            setDayEmissive(matByName.mat_beacon_core, g, 0.30);
            setNightEmissive(matByName.mat_beacon_core, g, 1.65);
        }
    });

    // 1. Molded Tactical Skid Ring Base (flush floor contact at y = 0)
    const baseSkidGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBaseIn, 0],
        [L.rBaseOut, 0],
        [L.rBaseOut, L.baseH * 0.65],
        [L.rBaseOut - 0.008 * S, L.baseH],
        [L.rBaseIn + 0.008 * S, L.baseH],
        [L.rBaseIn, L.baseH * 0.65],
        [L.rBaseIn, 0]
    ], 22, [1.0, 1.0, L.rCoilZ / L.rCoil]));
    animGroup.add(markNamedPart(makeMesh('line_base_skid_ring', baseSkidGeo, matRubber)));
    baseSkidGeo.dispose();

    // 2. Stacked Braided Kernmantle Rope Coils (Primary Silhouette)
    for (let t = 0; t < L.coilTurns; t++) {
        const turnY = L.baseH + L.rRope * 0.85 + t * L.stepY;
        const rShrink = 1.0 - t * 0.025;
        const jitterX = (rand() - 0.5) * 0.006 * S;
        const jitterZ = (rand() - 0.5) * 0.006 * S;
        const pts = [];
        const segs = 24;
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            const waveY = Math.sin(a * 2 + t * 1.1) * 0.003 * S;
            const rx = L.rCoil * rShrink;
            const rz = L.rCoilZ * rShrink;
            pts.push([Math.cos(a) * rx + jitterX, turnY + waveY, Math.sin(a) * rz + jitterZ]);
        }
        const coilGeo = makeTaperedTube(pts, L.rRope, 28, 8, { closed: true, profile: 'round' });
        const coilMesh = makeMesh(`line_rope_coil_${t + 1}`, coilGeo, matRope);
        if (t === 0) markNamedPart(coilMesh);
        animGroup.add(coilMesh);
        coilGeo.dispose();
    }

    // 3. Twin Tactical Webbing Cinch Straps + Polymer Side-Release Buckles (Left & Right)
    const coilMidY = L.baseH + (L.coilTopY - L.baseH) * 0.5;
    const coilSpanH = L.coilTopY - L.baseH;
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn < 0 ? 'r' : 'l';
        const sx = sgn * L.rCoil * 0.96;
        const innerX = sgn * (L.rCoil - L.rRope * 2.15);
        const outerX = sgn * (L.rCoil + L.rRope * 1.18);
        const topY = L.coilTopY + 0.006 * S;
        const botY = L.baseH * 0.35;

        const strapPts = [
            [innerX, botY, 0],
            [sx, botY - 0.002 * S, 0],
            [outerX, botY + 0.012 * S, 0],
            [outerX + sgn * 0.004 * S, coilMidY, 0],
            [outerX, topY - 0.010 * S, 0],
            [sx, topY + 0.004 * S, 0],
            [innerX, topY - 0.004 * S, 0],
            [innerX - sgn * 0.004 * S, coilMidY, 0]
        ];
        const strapGeo = makeTaperedTube(strapPts, L.strapThick, 22, 6, {
            closed: true,
            profile: 'strap',
            aspect: L.strapW / (L.strapThick * 2),
            normalHint: [0, 0, 1]
        });
        animGroup.add(markNamedPart(makeMesh(`line_webbing_strap_${tag}`, strapGeo, matWebbing)));
        strapGeo.dispose();

        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.044 * S, L.strapW * 1.24, 0.005 * S, 2, 2.3));
        const buckle = makeMesh(`line_strap_buckle_${tag}`, buckleGeo, matRubber);
        buckle.position.set(outerX + sgn * 0.005 * S, coilMidY, 0);
        animGroup.add(buckle);
        buckleGeo.dispose();

        const clipPinGeo = makeRoundedBox(0.014 * S, 0.016 * S, L.strapW * 1.38, 0.003 * S, 1, 2.2);
        const clipPin = makeMesh(`line_buckle_release_${tag}`, clipPinGeo, matLock);
        clipPin.position.set(outerX + sgn * 0.006 * S, coilMidY + 0.006 * S, 0);
        animGroup.add(clipPin);
        clipPinGeo.dispose();

        // Back-side D-ring keeper loop for back_34 visual interest
        const keeperRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.010 * S, -0.005 * S], [0.016 * S, -0.005 * S], [0.016 * S, 0.005 * S], [0.010 * S, 0.005 * S], [0.010 * S, -0.005 * S]
        ], 12));
        const keeper = makeMesh(`line_rear_keeper_ring_${idx + 1}`, keeperRingGeo, matAlloy);
        keeper.position.set(sgn * L.rCoil * 0.62, L.coilTopY - L.rRope * 0.35, -L.rCoilZ * 0.88);
        keeper.rotation.set(Math.PI * 0.38, sgn * 0.35, 0);
        animGroup.add(keeper);
        keeperRingGeo.dispose();
    }

    // 4. Front Tactical Spec Tag Plate + Canvas Decal (Front-Left +Z face)
    const tagGroup = makeGroup('line_spec_tag_group');
    tagGroup.position.set(0.032 * S, coilMidY, L.rCoilZ + L.rRope * 1.05);
    tagGroup.rotation.set(-0.08, 0.14, 0);
    animGroup.add(tagGroup);

    const tagPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tagW, L.tagH, L.tagD, 0.003 * S, 2, 2.3));
    const tagPlate = markNamedPart(makeMesh('line_spec_tag_plate', tagPlateGeo, matRubber));
    tagGroup.add(tagPlate);
    tagPlateGeo.dispose();

    mountSurfaceDecal('line_spec_decal', tagPlate, matSpecDecal, [L.tagW * 0.86, L.tagH * 0.78], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: tagGroup
    });

    const tagBacking = makeStrutBetween(
        'line_spec_tag_mount',
        [0, 0, -L.tagD * 0.3],
        [0, 0, -L.rRope * 1.2],
        0.008 * S,
        matWebbing,
        { parent: tagGroup, radialSeg: 6 }
    );
    if (tagBacking) tagBacking.castShadow = true;

    // 5. Forged D-Ring Locking Carabiner (Hero Front-Right Hardware)
    const carabinerGroup = makeGroup('line_carabiner_assembly');
    carabinerGroup.position.set(-L.rCoil * 0.56, L.coilTopY - L.rRope * 0.15, L.rCoilZ * 0.62);
    carabinerGroup.rotation.set(0.32, -0.42, -0.26);
    animGroup.add(carabinerGroup);

    const cBodyPts = [
        [0.026 * S, -0.056 * S, 0],
        [-0.014 * S, -0.058 * S, 0],
        [-0.034 * S, -0.036 * S, 0],
        [-0.036 * S, 0.036 * S, 0],
        [-0.012 * S, 0.064 * S, 0],
        [0.024 * S, 0.056 * S, 0],
        [0.032 * S, 0.034 * S, 0]
    ];
    const cBodyGeo = bakeConvexEdgeHighlight(makeTaperedTube(cBodyPts, 0.0095 * S, 20, 8, { profile: 'd_trim', aspect: 1.2, normalHint: [0, 0, 1] }));
    carabinerGroup.add(markNamedPart(makeMesh('line_carabiner_frame', cBodyGeo, matAlloy)));
    cBodyGeo.dispose();

    const cGate = makeStrutBetween(
        'line_carabiner_gate',
        [0.026 * S, -0.054 * S, 0],
        [0.031 * S, 0.034 * S, 0],
        0.0075 * S,
        matAlloy,
        { embed: 0.006 * S, parent: carabinerGroup, radialSeg: 8 }
    );
    if (cGate) markNamedPart(cGate);

    const lockSleeveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S], [L.rLock, -0.018 * S], [L.rLock * 1.08, -0.012 * S],
        [L.rLock * 1.08, 0.012 * S], [L.rLock, 0.018 * S], [0, 0.018 * S]
    ], 12));
    const lockSleeve = makeMesh('line_carabiner_screwlock', lockSleeveGeo, matLock);
    lockSleeve.position.set(0.029 * S, -0.008 * S, 0);
    lockSleeve.rotation.z = -0.06;
    carabinerGroup.add(lockSleeve);
    lockSleeveGeo.dispose();

    // 6. Figure-8 Tactical Descender / Belay Plate (Hero Upper-Left Hardware)
    const fig8Group = makeGroup('line_descender_assembly');
    fig8Group.position.set(L.rCoil * 0.50, L.coilTopY + 0.008 * S, L.rCoilZ * 0.42);
    fig8Group.rotation.set(-0.46, 0.38, 0.22);
    animGroup.add(fig8Group);

    const fig8Outer = [];
    const bigCY = 0.026 * S, bigR = 0.044 * S;
    const smallCY = -0.042 * S, smallR = 0.026 * S;
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const yRaw = Math.sin(a);
        const xRaw = Math.cos(a);
        if (yRaw >= -0.25) {
            fig8Outer.push([xRaw * bigR, bigCY + yRaw * bigR]);
        } else {
            const blend = (-yRaw - 0.25) / 0.75;
            const rMix = bigR * (1 - blend) + smallR * blend;
            fig8Outer.push([xRaw * rMix * 0.88, smallCY + yRaw * smallR]);
        }
    }
    const bigHole = [];
    const smallHole = [];
    for (let i = 0; i < 12; i++) {
        const a = -(i / 12) * Math.PI * 2;
        bigHole.push([Math.cos(a) * bigR * 0.56, bigCY + Math.sin(a) * bigR * 0.56]);
        smallHole.push([Math.cos(a) * smallR * 0.48, smallCY + Math.sin(a) * smallR * 0.48]);
    }
    const fig8Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(fig8Outer, 0.014 * S, 0.003 * S, {
        axis: 'z',
        bevelSegments: 2,
        holes: [bigHole, smallHole]
    }));
    fig8Group.add(markNamedPart(makeMesh('line_figure8_descender', fig8Geo, matAlloy)));
    fig8Geo.dispose();

    // Small retention loop tying descender onto upper coil
    const descenderLoop = makeStrutBetween(
        'line_descender_lanyard',
        [0, smallCY, -0.004 * S],
        [0, smallCY - 0.014 * S, -0.028 * S],
        0.008 * S,
        matWebbing,
        { parent: fig8Group, radialSeg: 6 }
    );
    if (descenderLoop) descenderLoop.castShadow = true;

    // 7. Tactical Locator Beacon / Strobe Pod (`core_pivot` energy_core)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [-L.rCoil * 0.92, coilMidY + 0.012 * S, L.rCoilZ * 0.34], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-25, 25] }
    });
    const beaconOffset = makeOffsetGroup(corePivot, 'beacon_offset', { rot: [0.12, -0.45, 0] });

    const beaconBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBeacon * 1.75, L.rBeacon * 2.35, L.rBeacon * 1.15, 0.006 * S, 2, 2.4));
    beaconOffset.add(markNamedPart(makeMesh('line_beacon_housing', beaconBodyGeo, matRubber)));
    beaconBodyGeo.dispose();

    const beaconBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBeacon * 0.72, 0], [L.rBeacon * 0.76, 0.008 * S], [L.rBeacon * 0.56, 0.010 * S], [0, 0.010 * S]
    ], 14));
    const beaconBezel = makeMesh('line_beacon_bezel', beaconBezelGeo, matLock);
    beaconBezel.position.set(0, 0.004 * S, L.rBeacon * 0.52);
    beaconBezel.rotation.x = Math.PI * 0.5;
    beaconOffset.add(beaconBezel);
    beaconBezelGeo.dispose();

    const beaconCoreGeo = makeLatheProfile([
        [0, 0], [L.rBeacon * 0.50, 0], [L.rBeacon * 0.44, 0.012 * S], [0, 0.015 * S]
    ], 12);
    const beaconCore = markNamedPart(makeMesh('line_beacon_emitter', beaconCoreGeo, matBeaconCore, false));
    beaconCore.position.set(0, 0.004 * S, L.rBeacon * 0.58);
    beaconCore.rotation.x = Math.PI * 0.5;
    beaconOffset.add(beaconCore);
    beaconCoreGeo.dispose();

    const beaconLensGeo = makeLatheProfile([
        [0, 0], [L.rBeacon * 0.58, 0], [L.rBeacon * 0.50, 0.016 * S], [0, 0.022 * S]
    ], 14);
    const beaconLens = makeMesh('line_beacon_lens', beaconLensGeo, matBeaconLens, false);
    beaconLens.position.set(0, 0.004 * S, L.rBeacon * 0.56);
    beaconLens.rotation.x = Math.PI * 0.5;
    beaconOffset.add(beaconLens);
    beaconLensGeo.dispose();

    makeStrutBetween(
        'line_beacon_clip',
        [0, 0, -L.rBeacon * 0.4],
        [0.014 * S, -0.004 * S, -L.rBeacon * 1.4],
        0.007 * S,
        matAlloy,
        { parent: beaconOffset, radialSeg: 6 }
    );

    // 8. Stopper Knot, Heat-Shrink Ferrule & Skinned Paracord Whip-Tail (`tassel_pivot`)
    const knotX = L.rCoil * 0.72;
    const knotY = L.baseH + L.rRope * 1.65;
    const knotZ = L.rCoilZ * 0.72;

    const knotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rRope * 2.2, L.rRope * 1.9, L.rRope * 2.1, L.rRope * 0.72, 2, 2.3));
    const knotMesh = markNamedPart(makeMesh('line_stopper_knot', knotGeo, matRope));
    knotMesh.position.set(knotX, knotY, knotZ);
    knotMesh.rotation.set(0.24, 0.55, -0.18);
    animGroup.add(knotMesh);
    knotGeo.dispose();

    const tasselPivot = mountPivotAtLocal('tassel_pivot', animGroup, [knotX, knotY, knotZ], {
        role: 'rope_tail',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-20, 20] }
    });

    const tailDropY = L.rRope * 0.88 - knotY;
    const tailPts = [
        [0, 0, 0],
        [0.032 * S, tailDropY * 0.42, 0.038 * S],
        [0.064 * S, tailDropY * 0.88, 0.068 * S],
        [0.098 * S, tailDropY, 0.088 * S]
    ];
    const tailRig = makeSkinnedTube('line_rope_whip_tail', tailPts, [L.rRope * 0.86, L.rRope * 0.82, L.rRope * 0.78, L.rRope * 0.72], matRope, {
        boneCount: 3,
        bonePrefix: 'tassel',
        parent: tasselPivot,
        ignoreGroundAlign: true,
        tubularSeg: 14,
        radialSeg: 8
    });
    if (tailRig && tailRig.tipBone) {
        const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.012 * S], [L.rRope * 0.78, -0.012 * S], [L.rRope * 0.78, 0.014 * S], [0, 0.014 * S]
        ], 10));
        const ferrule = makeMesh('line_tail_shrink_ferrule', ferruleGeo, matRubber);
        ferrule.position.set(...tailRig.tipLocalPos);
        ferrule.rotation.set(Math.PI * 0.5, 0, -Math.PI * 0.25);
        tailRig.tipBone.add(ferrule);
        ferruleGeo.dispose();
    }

    // 9. Optional 3-Prong Forged Tactical Grappling Anchor (`hasAnchorHook` Structure Knob)
    if (hasAnchorHook) {
        const hookGroup = makeGroup('line_anchor_hook_group');
        hookGroup.position.set(0, L.coilTopY + L.rShaft * 0.72, -0.012 * S);
        hookGroup.rotation.set(0.14, 0.28, -0.06);
        animGroup.add(hookGroup);

        const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -L.hookLen * 0.52],
            [L.rShaft * 1.15, -L.hookLen * 0.52],
            [L.rShaft * 1.15, -L.hookLen * 0.36],
            [L.rShaft * 0.88, -L.hookLen * 0.30],
            [L.rShaft * 0.88, L.hookLen * 0.24],
            [L.rShaft * 1.42, L.hookLen * 0.30],
            [L.rShaft * 1.42, L.hookLen * 0.44],
            [L.rShaft * 0.75, L.hookLen * 0.52],
            [0, L.hookLen * 0.55]
        ], 14));
        const shaftMesh = markNamedPart(makeMesh('line_anchor_shaft', shaftGeo, matAlloy));
        shaftMesh.rotation.z = -Math.PI * 0.5;
        hookGroup.add(shaftMesh);
        shaftGeo.dispose();

        const gripCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rShaft * 0.86, -0.026 * S], [L.rShaft * 1.24, -0.024 * S],
            [L.rShaft * 1.24, 0.024 * S], [L.rShaft * 0.86, 0.026 * S]
        ], 12));
        const gripCollar = makeMesh('line_anchor_knurl_collar', gripCollarGeo, matLock);
        gripCollar.rotation.z = -Math.PI * 0.5;
        hookGroup.add(gripCollar);
        gripCollarGeo.dispose();

        const eyeRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.011 * S, -0.006 * S], [0.020 * S, -0.006 * S],
            [0.020 * S, 0.006 * S], [0.011 * S, 0.006 * S], [0.011 * S, -0.006 * S]
        ], 14));
        const eyeRing = makeMesh('line_anchor_eyelet', eyeRingGeo, matAlloy);
        eyeRing.position.set(-L.hookLen * 0.58, 0, 0);
        eyeRing.rotation.x = Math.PI * 0.5;
        hookGroup.add(eyeRing);
        eyeRingGeo.dispose();

        for (let p = 0; p < 3; p++) {
            const ang = (p / 3) * Math.PI * 2 + 0.35;
            const c = Math.cos(ang), s = Math.sin(ang);
            const prongPts = [
                [L.hookLen * 0.36, 0, 0],
                [L.hookLen * 0.44, c * 0.036 * S, s * 0.036 * S],
                [L.hookLen * 0.30, c * 0.072 * S, s * 0.072 * S],
                [L.hookLen * 0.14, c * 0.064 * S, s * 0.064 * S]
            ];
            const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube(prongPts, [0.011 * S, 0.010 * S, 0.008 * S, 0.003 * S], 12, 6, { profile: 'd_trim' }));
            hookGroup.add(makeMesh(`line_anchor_prong_${p + 1}`, prongGeo, matAlloy));
            prongGeo.dispose();
        }

        // Twin anchor-to-coil retention cradles so hook embeds solidly into top coil
        for (const [ci, cx] of [-0.042 * S, 0.028 * S].entries()) {
            makeStrutBetween(
                `line_anchor_cradle_${ci + 1}`,
                [cx, 0, 0],
                [cx, -L.rShaft * 1.9, 0],
                0.010 * S,
                matRubber,
                { parent: hookGroup, radialSeg: 8 }
            );
        }
    }

    // 10. Standard Pickup Socket & Analytical Physics Collider
    addSocket('pickup_center', animGroup, [0, L.baseH + coilSpanH * 0.55, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_tactical_climbing_line', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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