// Asset: acog_tactical_scope | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 4x32 ACOG Tactical Scope with fiber-optic collector, QD Picatinny mount, turrets, optional piggyback RMR & flip-up killflash cap.

export const meta = {
    id: 'acog_tactical_scope',
    name: 'ACOG Tactical Scope',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'weapon_optic_attachment', 'illuminated_reticle'],
    sceneTags: ['scope', 'acog', 'optic', 'tactical', 'military', 'loot', 'pickup', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'matte_black', options: ['matte_black', 'fde_tan', 'od_green', 'arctic_spec'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        opticLength: { type: 'number', group: 'proportion', default: 0.44, min: 0.36, max: 0.52, step: 0.02 },
        hasPiggybackRmr: { type: 'boolean', group: 'structure', default: true },
        hasKillflashAndCap: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical 4x32 ACOG', values: { colorway: 'matte_black', accentColor: '', opticLength: 0.44, hasPiggybackRmr: true, hasKillflashAndCap: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact CQB Optic', values: { colorway: 'od_green', accentColor: '', opticLength: 0.36, hasPiggybackRmr: false, hasKillflashAndCap: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Recon Rig', values: { colorway: 'fde_tan', accentColor: '', opticLength: 0.52, hasPiggybackRmr: true, hasKillflashAndCap: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Tritium Ops', values: { colorway: 'matte_black', accentColor: '#00E5FF', opticLength: 0.46, hasPiggybackRmr: true, hasKillflashAndCap: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Patrol Scope', values: { colorway: 'arctic_spec', accentColor: '#FF9E2C', opticLength: 0.42, hasPiggybackRmr: false, hasKillflashAndCap: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_carbine_rifle', 'laser_peq_module', 'tactical_ammo_crate', 'suppressor_muzzle_kit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        inferPropVfxRoleProfile, makeLatheProfile, makeRoundedBox,
        makeBeveledExtrude, makeRecessedPanel, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['matte_black', 'fde_tan', 'od_green', 'arctic_spec'], 'matte_black');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const opticLength = clamp(options.opticLength, 0.36, 0.52, 0.44);
    const hasPiggybackRmr = options.hasPiggybackRmr !== undefined ? Boolean(options.hasPiggybackRmr) : true;
    const hasKillflashAndCap = options.hasKillflashAndCap !== undefined ? Boolean(options.hasKillflashAndCap) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, opticLength, hasPiggybackRmr, hasKillflashAndCap, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: 'epic',
        hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        matte_black: { body: '#2E333B', trim: '#1F2329', hardware: '#6C7582', brass: '#D4A24C', lens: '#1B4B7A', fiber: '#FF3B4E' },
        fde_tan: { body: '#9B8568', trim: '#3A322A', hardware: '#525964', brass: '#D4A24C', lens: '#1E5B53', fiber: '#FF5E2B' },
        od_green: { body: '#495744', trim: '#262C25', hardware: '#5A636E', brass: '#C99A44', lens: '#22526B', fiber: '#48E56B' },
        arctic_spec: { body: '#DCE3EA', trim: '#38414C', hardware: '#7B8694', brass: '#D4A24C', lens: '#1D4E89', fiber: '#00C8FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.matte_black;
    const fiberHex = resolveHex(accentColor, pal.fiber);

    const L = strictLayout({
        S,
        totalLen: opticLength * S,
        halfLen: opticLength * 0.5 * S,
        mountW: 0.088 * S,
        mountH: 0.044 * S,
        mountL: 0.195 * S,
        bridgeH: 0.042 * S,
        rObj: 0.074 * S,
        rObjInner: 0.058 * S,
        rPrism: 0.056 * S,
        rOcular: 0.052 * S,
        rOcularInner: 0.038 * S,
        opticY: (0.044 + 0.042 + 0.056) * S,
        rTurret: 0.022 * S,
        turretH: 0.032 * S,
        rFiber: 0.0085 * S,
        rFiberSheath: 0.0155 * S,
        killflashLen: 0.052 * S,
        rNut: 0.017 * S
    });

    const matBody = makeMat('mat_acog_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matRubber = makeMat('mat_acog_rubber', 'secondary_trim', {
        color: pal.trim, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matHardware = makeMat('mat_acog_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_acog_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matLens = makeMat('mat_acog_lens', 'glass_clear', {
        color: pal.lens, roughness: 0.08, metalness: 0.38, clearcoat: 0.9, clearcoatRoughness: 0.06
    });
    const matSheath = makeMat('mat_acog_sheath', 'glass_clear', {
        color: '#E6F4FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matFiber = makeMat('mat_acog_fiber', 'emissive_core', {
        color: fiberHex, roughness: 0.12, metalness: 0.06,
        emissive: fiberHex, emissiveIntensity: nightMode ? 1.65 : 0.55,
        dayEmissive: fiberHex, dayEmissiveIntensity: 0.55,
        nightEmissive: fiberHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.matte_black;
        const f = rHex(applied.accentColor, p.fiber);
        if (matByName.mat_acog_body) matByName.mat_acog_body.color.set(p.body);
        if (matByName.mat_acog_rubber) matByName.mat_acog_rubber.color.set(p.trim);
        if (matByName.mat_acog_hardware) matByName.mat_acog_hardware.color.set(p.hardware);
        if (matByName.mat_acog_lens) matByName.mat_acog_lens.color.set(p.lens);
        if (matByName.mat_acog_fiber) {
            matByName.mat_acog_fiber.color.set(f);
            setDayEmissive(matByName.mat_acog_fiber, f, 0.55);
            setNightEmissive(matByName.mat_acog_fiber, f, 1.65);
        }
    });

    // 1. Picatinny QD Rail Mount Base & Clamp Hardware
    const mountBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mountW, L.mountH, L.mountL, 0.008 * S, 2, 2.5));
    const mountBase = markNamedPart(makeMesh('scope_rail_mount_base', mountBaseGeo, matRubber));
    mountBase.position.set(0, L.mountH * 0.5, -0.015 * S);
    animGroup.add(mountBase);
    mountBaseGeo.dispose();

    const clampRailGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.mountW * 0.56, 0], [L.mountW * 0.56, 0], [L.mountW * 0.62, L.mountH * 0.42],
        [L.mountW * 0.46, L.mountH * 0.72], [-L.mountW * 0.46, L.mountH * 0.72], [-L.mountW * 0.62, L.mountH * 0.42]
    ], L.mountL * 0.92, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
    const clampRail = makeMesh('scope_rail_clamp_jaw', clampRailGeo, matHardware);
    clampRail.position.set(0, 0.004 * S, -0.015 * S);
    animGroup.add(clampRail);
    clampRailGeo.dispose();

    // Right-side chunky knurled thumb nuts (asymmetric detail)
    const nutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rNut * 0.72, 0], [L.rNut, 0.005 * S], [L.rNut, 0.022 * S],
        [L.rNut * 0.78, 0.026 * S], [0, 0.026 * S]
    ], 12));
    for (const [idx, nz] of [-0.068 * S, 0.038 * S].entries()) {
        const nut = makeMesh(`scope_thumb_nut_${idx + 1}`, nutGeo, matHardware);
        nut.rotation.z = Math.PI * 0.5;
        nut.position.set(-L.mountW * 0.54, L.mountH * 0.52, nz);
        animGroup.add(nut);
    }
    nutGeo.dispose();

    // Left-side QD throw lever
    const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.024 * S, 0.095 * S, 0.005 * S, 2, 2.4));
    const qdLever = markNamedPart(makeMesh('scope_qd_throw_lever', leverGeo, matHardware));
    qdLever.position.set(L.mountW * 0.58, L.mountH * 0.54, -0.022 * S);
    qdLever.rotation.y = 0.14;
    animGroup.add(qdLever);
    leverGeo.dispose();

    // Twin structural stanchions bridging mount to scope housing
    const bridgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.072 * S, 0], [0.062 * S, 0], [0.088 * S, L.bridgeH + 0.038 * S], [-0.088 * S, L.bridgeH + 0.038 * S]
    ], L.mountW * 0.76, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.12);
    const bridgeMesh = markNamedPart(makeMesh('scope_mount_stanchion', bridgeGeo, matBody));
    bridgeMesh.position.set(0, L.mountH - 0.012 * S, -0.015 * S);
    animGroup.add(bridgeMesh);
    bridgeGeo.dispose();

    // 2. Stepped Forged ACOG Main Optical Tube (+Z Objective, -Z Ocular)
    const yRear = -L.halfLen;
    const yRearInner = yRear + 0.036 * S;
    const yFront = L.halfLen;
    const yFrontInner = yFront - 0.044 * S;

    const mainTubeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, yRearInner],
        [L.rOcularInner, yRearInner],
        [L.rOcularInner, yRear + 0.004 * S],
        [L.rOcular, yRear + 0.006 * S],
        [L.rOcular, yRear + 0.085 * S],
        [L.rPrism * 0.88, yRear + 0.115 * S],
        [L.rPrism, -0.055 * S],
        [L.rPrism * 1.06, 0.025 * S],
        [L.rObj * 0.94, 0.085 * S],
        [L.rObj, yFront - 0.075 * S],
        [L.rObj * 1.03, yFront - 0.016 * S],
        [L.rObj * 0.98, yFront],
        [L.rObjInner, yFront],
        [L.rObjInner, yFrontInner],
        [0, yFrontInner]
    ], 24), 0.12);
    const mainTube = markNamedPart(makeMesh('scope_main_body', mainTubeGeo, matBody));
    mainTube.rotation.x = Math.PI * 0.5;
    mainTube.position.set(0, L.opticY, 0);
    animGroup.add(mainTube);
    mainTubeGeo.dispose();

    // Central reinforced prism saddle block (signature angular ACOG mid-housing)
    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPrism * 2.18, L.rPrism * 2.08, 0.155 * S, 0.014 * S, 2, 2.5));
    const prismSaddle = markNamedPart(makeMesh('scope_prism_saddle', saddleGeo, matBody));
    prismSaddle.position.set(0, L.opticY - 0.004 * S, -0.012 * S);
    animGroup.add(prismSaddle);
    saddleGeo.dispose();

    // Left-side laser-etched tactical spec decal on prism saddle
    const specPlateMat = makeCanvasDecal('mat_acog_spec_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#C8D4E0';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 16, w - 24, h - 32);
        ctx2d.fillStyle = '#E6EEF6';
        ctx2d.font = 'bold 48px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('4x32 ACOG', w * 0.5, h * 0.44, w - 48);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('TA31-MIL · 5.56', w * 0.5, h * 0.74, w - 48);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.25 });
    mountSurfaceDecal('scope_spec_plate_decal', prismSaddle, specPlateMat, [0.105 * S, 0.052 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Knurled rubber ocular eyecup & diopter grip collar (-Z)
    const eyecupGeo = makeLatheProfile([
        [L.rOcular * 0.96, yRear - 0.012 * S],
        [L.rOcular * 1.12, yRear - 0.008 * S],
        [L.rOcular * 1.12, yRear + 0.052 * S],
        [L.rOcular * 0.96, yRear + 0.056 * S]
    ], 20);
    const eyecup = markNamedPart(makeMesh('scope_ocular_eyecup', eyecupGeo, matRubber));
    eyecup.rotation.x = Math.PI * 0.5;
    eyecup.position.set(0, L.opticY, 0);
    animGroup.add(eyecup);
    eyecupGeo.dispose();

    // 3. Front Objective Lens (+Z) & Rear Illuminated Reticle Chamber (-Z)
    const objLensGeo = makeLatheProfile([
        [0, yFrontInner - 0.004 * S],
        [L.rObjInner * 0.98, yFrontInner - 0.004 * S],
        [L.rObjInner * 0.98, yFrontInner + 0.006 * S],
        [L.rObjInner * 0.52, yFrontInner + 0.016 * S],
        [0, yFrontInner + 0.020 * S]
    ], 20);
    const objLens = markNamedPart(makeMesh('scope_objective_lens', objLensGeo, matLens, false));
    objLens.rotation.x = Math.PI * 0.5;
    objLens.position.set(0, L.opticY, 0);
    animGroup.add(objLens);
    objLensGeo.dispose();

    const objBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rObjInner * 0.94, yFrontInner + 0.004 * S],
        [L.rObjInner * 1.03, yFrontInner + 0.004 * S],
        [L.rObjInner * 1.03, yFront - 0.006 * S],
        [L.rObjInner * 0.94, yFront - 0.006 * S]
    ], 20));
    const objBezel = makeMesh('scope_objective_inner_bezel', objBezelGeo, matHardware);
    objBezel.rotation.x = Math.PI * 0.5;
    objBezel.position.set(0, L.opticY, 0);
    animGroup.add(objBezel);
    objBezelGeo.dispose();

    // Rear ocular lens backing & illuminated BDC chevron reticle
    const ocularBackGeo = makeLatheProfile([
        [0, yRearInner - 0.004 * S],
        [L.rOcularInner * 0.96, yRearInner - 0.004 * S],
        [L.rOcularInner * 0.96, yRearInner + 0.006 * S],
        [0, yRearInner + 0.006 * S]
    ], 18);
    const ocularBacking = markNamedPart(makeMesh('scope_ocular_lens', ocularBackGeo, matLens, false));
    ocularBacking.rotation.x = Math.PI * 0.5;
    ocularBacking.position.set(0, L.opticY, 0);
    animGroup.add(ocularBacking);
    ocularBackGeo.dispose();

    const reticleMat = makeCanvasDecal('mat_acog_reticle_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1724';
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.strokeStyle = '#334E68';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.14, cy);
        ctx2d.lineTo(w * 0.36, cy);
        ctx2d.moveTo(w * 0.64, cy);
        ctx2d.lineTo(w * 0.86, cy);
        ctx2d.moveTo(cx, cy + 20);
        ctx2d.lineTo(cx, h * 0.84);
        ctx2d.stroke();
        ctx2d.strokeStyle = fiberHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(cx - 24, cy + 16);
        ctx2d.lineTo(cx, cy - 14);
        ctx2d.lineTo(cx + 24, cy + 16);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#9FB3C8';
        ctx2d.lineWidth = 3;
        for (const [ry, rw] of [[cy + 42, 20], [cy + 66, 15], [cy + 88, 11]]) {
            ctx2d.beginPath();
            ctx2d.moveTo(cx - rw, ry);
            ctx2d.lineTo(cx + rw, ry);
            ctx2d.stroke();
        }
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.14, metalness: 0.10,
        emissive: fiberHex, emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: fiberHex, dayEmissiveIntensity: 0.35,
        nightEmissive: fiberHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('scope_reticle_decal', ocularBacking, reticleMat, [L.rOcularInner * 1.72, L.rOcularInner * 1.72], {
        face: '-z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    // 4. Signature Top Fiber-Optic Collector Tube + Armored Saddles
    const fiberStartZ = 0.032 * S;
    const fiberEndZ = L.halfLen - 0.022 * S;
    const fiberY = L.opticY + L.rObj + 0.010 * S;

    const fiberCoreGeo = makeTaperedTube([
        [0, fiberY, fiberStartZ], [0, fiberY, fiberEndZ]
    ], L.rFiber, 8, 10, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('scope_fiber_optic_core', fiberCoreGeo, matFiber, false)));
    fiberCoreGeo.dispose();

    const fiberSheathGeo = makeTaperedTube([
        [0, fiberY, fiberStartZ - 0.004 * S], [0, fiberY, fiberEndZ + 0.004 * S]
    ], L.rFiberSheath, 8, 12, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('scope_fiber_optic_sheath', fiberSheathGeo, matSheath, false)));
    fiberSheathGeo.dispose();

    const fiberGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rFiberSheath * 2.65, 0.036 * S, 0.028 * S, 0.006 * S, 2, 2.5));
    for (const [idx, sz] of [fiberStartZ, fiberEndZ].entries()) {
        const saddle = makeMesh(`scope_fiber_saddle_${idx + 1}`, fiberGuardGeo, matBody);
        saddle.position.set(0, fiberY - 0.010 * S, sz);
        animGroup.add(saddle);
    }
    fiberGuardGeo.dispose();

    // 5. Windage (Right -X) & Elevation (Top +Y) Capped Adjustment Turrets
    const turretCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rTurret * 1.15, 0], [L.rTurret * 1.15, 0.008 * S],
        [L.rTurret * 0.96, 0.010 * S], [L.rTurret * 1.04, 0.014 * S],
        [L.rTurret * 1.04, L.turretH - 0.004 * S], [L.rTurret * 0.92, L.turretH], [0, L.turretH]
    ], 14));
    const brassRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rTurret * 0.96, 0.007 * S], [L.rTurret * 1.18, 0.007 * S],
        [L.rTurret * 1.18, 0.013 * S], [L.rTurret * 0.96, 0.013 * S]
    ], 14));

    const elevTurret = markNamedPart(makeMesh('scope_turret_elevation', turretCapGeo, matHardware));
    elevTurret.position.set(0, L.opticY + L.rPrism - 0.004 * S, -0.006 * S);
    animGroup.add(elevTurret);

    const elevRing = makeMesh('scope_turret_elev_brass', brassRingGeo, matBrass);
    elevRing.position.copy(elevTurret.position);
    animGroup.add(elevRing);

    const windTurret = markNamedPart(makeMesh('scope_turret_windage', turretCapGeo, matHardware));
    windTurret.rotation.z = Math.PI * 0.5;
    windTurret.position.set(-(L.rPrism * 1.02), L.opticY, -0.006 * S);
    animGroup.add(windTurret);

    const windRing = makeMesh('scope_turret_wind_brass', brassRingGeo, matBrass);
    windRing.rotation.z = Math.PI * 0.5;
    windRing.position.copy(windTurret.position);
    animGroup.add(windRing);

    turretCapGeo.dispose();
    brassRingGeo.dispose();

    const dialMat = makeCanvasDecal('mat_acog_turret_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252B33';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F0F4F8';
        ctx2d.font = 'bold 52px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('UP', w * 0.5, h * 0.56, w * 0.65);
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillStyle = pal.brass;
        ctx2d.fillText('1/2 MOA', w * 0.5, h * 0.78, w * 0.72);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });
    mountSurfaceDecal('scope_elev_dial_decal', elevTurret, dialMat, [L.rTurret * 1.65, L.rTurret * 1.65], {
        face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    // Retaining cable loop connecting turret caps
    const lanyardGeo = makeTaperedTube([
        [0, L.opticY + L.rPrism + 0.008 * S, -0.006 * S],
        [-L.rPrism * 0.85, L.opticY + L.rPrism * 0.82, -0.022 * S],
        [-L.rPrism * 1.10, L.opticY, -0.006 * S]
    ], 0.0032 * S, 10, 6);
    animGroup.add(makeMesh('scope_turret_lanyard', lanyardGeo, matRubber));
    lanyardGeo.dispose();

    // 6. Optional Top Piggyback Micro Red-Dot Reflex Sight (RMR)
    let topRailY = L.opticY + L.rPrism + 0.012 * S;
    if (hasPiggybackRmr) {
        const rmrBaseY = L.opticY + L.rPrism + 0.008 * S;
        const rmrZ = -0.072 * S;
        const rmrMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, 0.076 * S, 0.005 * S, 2, 2.5));
        const rmrMount = markNamedPart(makeMesh('scope_rmr_adapter_plate', rmrMountGeo, matHardware));
        rmrMount.position.set(0, rmrBaseY, rmrZ);
        animGroup.add(rmrMount);
        rmrMountGeo.dispose();

        const rmrHoodGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.062 * S, 0.048 * S, 0.068 * S, 0.010 * S, 0.056 * S, 0.004 * S, { upAxis: '+z', omitBack: true }), 0.14);
        const rmrHood = markNamedPart(makeMesh('scope_rmr_reflex_hood', rmrHoodGeo, matBody));
        rmrHood.position.set(0, rmrBaseY + 0.030 * S, rmrZ);
        animGroup.add(rmrHood);
        rmrHoodGeo.dispose();

        const rmrLensGeo = makeRoundedBox(0.044 * S, 0.032 * S, 0.006 * S, 0.002 * S, 1, 2.2);
        const rmrLens = makeMesh('scope_rmr_window_glass', rmrLensGeo, matSheath, false);
        rmrLens.position.set(0, rmrBaseY + 0.032 * S, rmrZ + 0.012 * S);
        animGroup.add(rmrLens);
        rmrLensGeo.dispose();

        const rmrDotGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
        const rmrDot = makeMesh('scope_rmr_emitter_dot', rmrDotGeo, matFiber, false);
        rmrDot.position.set(0, rmrBaseY + 0.032 * S, rmrZ + 0.012 * S);
        animGroup.add(rmrDot);
        rmrDotGeo.dispose();

        topRailY = rmrBaseY + 0.056 * S;
    }

    // 7. Optional Front Killflash ARD Sunshade + Articulated Flip-Up Objective Cap
    if (hasKillflashAndCap) {
        const kfStartZ = L.halfLen - 0.012 * S;
        const kfEndZ = L.halfLen + L.killflashLen;
        const kfGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rObjInner * 0.96, kfStartZ],
            [L.rObj * 1.07, kfStartZ],
            [L.rObj * 1.07, kfEndZ - 0.006 * S],
            [L.rObj * 1.02, kfEndZ],
            [L.rObjInner * 0.96, kfEndZ],
            [L.rObjInner * 0.96, kfStartZ]
        ], 22));
        const kfMesh = markNamedPart(makeMesh('scope_killflash_shroud', kfGeo, matRubber));
        kfMesh.rotation.x = Math.PI * 0.5;
        kfMesh.position.set(0, L.opticY, 0);
        animGroup.add(kfMesh);
        kfGeo.dispose();

        const hingePos = [0, L.opticY + L.rObj * 1.07, kfEndZ - 0.008 * S];
        const hingeKnuckleGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.022 * S, 0.004 * S, 1, 2.4);
        const hingeKnuckle = makeMesh('scope_cap_hinge_knuckle', hingeKnuckleGeo, matHardware);
        hingeKnuckle.position.set(hingePos[0], hingePos[1] - 0.004 * S, hingePos[2]);
        animGroup.add(hingeKnuckle);
        hingeKnuckleGeo.dispose();

        const lensCapPivot = markNamedPart(mountPivotAtLocal('lens_cap_pivot', animGroup, hingePos, {
            role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [0, 135] }, defaultOpenRatio: 0.88
        }));
        const lensCapOffset = makeOffsetGroup(lensCapPivot, 'lens_cap_offset', { rot: [2.12, 0, 0], pos: [0, 0, 0] });

        const capArmGeo = makeRoundedBox(0.022 * S, 0.024 * S, 0.012 * S, 0.003 * S, 1, 2.2);
        const capArm = makeMesh('scope_cap_hinge_arm', capArmGeo, matRubber);
        capArm.position.set(0, -0.012 * S, 0.008 * S);
        lensCapOffset.add(capArm);
        capArmGeo.dispose();

        const capDiskGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rObj * 1.04, 0], [L.rObj * 1.08, 0.006 * S],
            [L.rObj * 1.08, 0.016 * S], [L.rObj * 0.94, 0.020 * S], [0, 0.020 * S]
        ], 20));
        const capDisk = markNamedPart(makeMesh('scope_flip_lens_cap', capDiskGeo, matRubber));
        capDisk.rotation.x = Math.PI * 0.5;
        capDisk.position.set(0, -L.rObj * 1.07, 0.002 * S);
        lensCapOffset.add(capDisk);
        capDiskGeo.dispose();
    }

    // 8. Standard Sockets & Physics Collider
    addSocket('pickup_center', animGroup, [0, L.opticY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('optic_rail', animGroup, [0, topRailY, -0.072 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_acog_scope', type: 'box', parentNode: animGroup, layer: 'pickup' });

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