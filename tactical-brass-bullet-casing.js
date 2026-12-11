// Asset: tactical_brass_bullet_casing | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy-caliber bottlenecked brass cartridge casing (+Z mouth, -Z headstamp rim)
// Rig: projectile_flight (spin_pivot + optional core_pivot), center pivot, locked alignment

export const meta = {
    id: 'tactical_brass_bullet_casing',
    name: 'Tactical Brass Bullet Casing',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'energy_core'],
    sceneTags: ['projectile', 'ammo', 'bullet_casing', 'shell', 'military', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'brass', options: ['brass', 'nickel', 'tactical_black'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        casingLength: { type: 'number', group: 'proportion', default: 0.64, min: 0.48, max: 0.82, step: 0.04 },
        fluteCount: { type: 'number', group: 'structure', default: 6, min: 0, max: 8, step: 2 },
        hasHeatCore: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Polished Brass Magnum', values: { finish: 'brass', accentColor: '', casingLength: 0.64, fluteCount: 6, hasHeatCore: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nickel Shell', values: { finish: 'nickel', accentColor: '', casingLength: 0.48, fluteCount: 4, hasHeatCore: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Anti-Materiel Case', values: { finish: 'brass', accentColor: '#FF9E2C', casingLength: 0.82, fluteCount: 8, hasHeatCore: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Hot Ejected Tracer Shell', values: { finish: 'tactical_black', accentColor: '#FF6B00', casingLength: 0.68, fluteCount: 6, hasHeatCore: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Smooth Match-Grade Case', values: { finish: 'tactical_black', accentColor: '#00E5FF', casingLength: 0.56, fluteCount: 0, hasHeatCore: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_ammo_crate', 'heavy_revolver_pistol', 'muzzle_flash_burst', 'armored_tactical_trooper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, inferPropVfxRoleProfile,
        makeLatheProfile, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['brass', 'nickel', 'tactical_black'], 'brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const casingLength = clamp(options.casingLength, 0.48, 0.82, 0.64);
    const fluteCount = clampInt(options.fluteCount, 0, 8, 6);
    const hasHeatCore = options.hasHeatCore !== undefined ? Boolean(options.hasHeatCore) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, casingLength, fluteCount, hasHeatCore, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'epic'
    });

    const PALETTES = {
        brass: { body: '#D4A24C', shoulder: '#B37444', primer: '#CC8A48', soot: '#2E333B', gasket: '#4A3F35', glow: '#FF9E2C' },
        nickel: { body: '#C6D0DA', shoulder: '#8E9AA8', primer: '#D4A24C', soot: '#2C3138', gasket: '#3E4652', glow: '#00E5FF' },
        tactical_black: { body: '#424954', shoulder: '#687382', primer: '#D4A24C', soot: '#24282E', gasket: '#525964', glow: '#FF6B00' }
    };
    const pal = PALETTES[finish] || PALETTES.brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const len = casingLength * S;
    const halfL = len * 0.5;
    const L = strictLayout({
        S,
        len,
        halfL,
        zRear: -halfL,
        zRimEnd: -halfL + len * 0.065,
        zGrooveEnd: -halfL + len * 0.125,
        zBeltEnd: -halfL + len * 0.215,
        zBodyEnd: -halfL + len * 0.67,
        zShoulderEnd: -halfL + len * 0.81,
        zMouth: halfL,
        rRim: 0.118 * S,
        rGroove: 0.082 * S,
        rBelt: 0.126 * S,
        rBodyRear: 0.112 * S,
        rBodyFront: 0.098 * S,
        rNeck: 0.058 * S,
        rMouth: 0.064 * S,
        rInnerBore: 0.044 * S,
        rPrimer: 0.040 * S
    });

    const matBody = makeMat('mat_casing_body', 'metal_hardware', {
        color: pal.body, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        weathering: 'subtle', aoAxis: 'radial_y'
    });
    const matShoulder = makeMat('mat_casing_shoulder', 'metal_hardware', {
        color: pal.shoulder, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86,
        weathering: 'subtle', aoAxis: 'radial_y'
    });
    const matPrimer = makeMat('mat_casing_primer', 'secondary_trim', {
        color: pal.primer, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88,
        aoAxis: 'radial_y'
    });
    const matSoot = makeMat('mat_casing_soot', 'primary_surface', {
        color: pal.soot, roughness: 0.86, metalness: 0.05,
        microKind: 'knurled_grip', aoAxis: 'uniform'
    });
    const matGasket = makeMat('mat_casing_gasket', 'secondary_trim', {
        color: pal.gasket, roughness: 0.72, metalness: 0.04,
        microKind: 'rubber', aoAxis: 'uniform'
    });
    const matCore = makeMat('mat_casing_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_casing_body) matByName.mat_casing_body.color.set(p.body);
        if (matByName.mat_casing_shoulder) matByName.mat_casing_shoulder.color.set(p.shoulder);
        if (matByName.mat_casing_primer) matByName.mat_casing_primer.color.set(p.primer);
        if (matByName.mat_casing_soot) matByName.mat_casing_soot.color.set(p.soot);
        if (matByName.mat_casing_gasket) matByName.mat_casing_gasket.color.set(p.gasket);
        if (matByName.mat_casing_core) {
            matByName.mat_casing_core.color.set(g);
            setDayEmissive(matByName.mat_casing_core, g, 0.35);
            setNightEmissive(matByName.mat_casing_core, g, 1.55);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: roleProfile.idleMotion
    }));

    // Stage 3 & 1: Watertight bottlenecked main hull with hollowed recessed mouth bore
    const hullGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.zRear],
        [L.rRim * 0.94, L.zRear],
        [L.rRim, L.zRear + 0.008 * S],
        [L.rRim, L.zRimEnd - 0.006 * S],
        [L.rRim * 0.92, L.zRimEnd],
        [L.rGroove, L.zRimEnd + 0.008 * S],
        [L.rGroove, L.zGrooveEnd - 0.006 * S],
        [L.rBelt * 0.95, L.zGrooveEnd + 0.006 * S],
        [L.rBelt, L.zGrooveEnd + 0.014 * S],
        [L.rBelt, L.zBeltEnd - 0.008 * S],
        [L.rBodyRear, L.zBeltEnd + 0.008 * S],
        [L.rBodyFront, L.zBodyEnd],
        [L.rNeck, L.zShoulderEnd],
        [L.rNeck * 1.02, L.zMouth - 0.022 * S],
        [L.rMouth, L.zMouth - 0.006 * S],
        [L.rMouth * 0.92, L.zMouth],
        [L.rInnerBore, L.zMouth - 0.004 * S],
        [L.rInnerBore * 0.92, L.zShoulderEnd - 0.04 * S],
        [0, L.zShoulderEnd - 0.04 * S]
    ], 20));
    hullGeo.rotateX(Math.PI * 0.5);
    const mainHull = markNamedPart(makeMesh('casing_main_hull', hullGeo, matBody));
    spinPivot.add(mainHull);
    hullGeo.dispose();

    // Stage 2: Annealed shoulder heat-tint collar
    const shoulderGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.zBodyEnd - 0.012 * S],
        [L.rBodyFront + 0.005 * S, L.zBodyEnd - 0.012 * S],
        [L.rBodyFront + 0.006 * S, L.zBodyEnd + 0.010 * S],
        [L.rNeck + 0.005 * S, L.zShoulderEnd + 0.008 * S],
        [L.rNeck + 0.002 * S, L.zShoulderEnd + 0.026 * S],
        [0, L.zShoulderEnd + 0.026 * S]
    ], 20));
    shoulderGeo.rotateX(Math.PI * 0.5);
    const shoulderCollar = markNamedPart(makeMesh('casing_annealed_shoulder', shoulderGeo, matShoulder));
    spinPivot.add(shoulderCollar);
    shoulderGeo.dispose();

    // Stage 1: Flared mouth crimp collar & 6 chunky crimp petals
    const mouthLipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rInnerBore * 1.02, L.zMouth - 0.024 * S],
        [L.rMouth + 0.006 * S, L.zMouth - 0.018 * S],
        [L.rMouth + 0.007 * S, L.zMouth - 0.005 * S],
        [L.rInnerBore * 1.02, L.zMouth + 0.002 * S]
    ], 16));
    mouthLipGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('casing_mouth_lip_collar', mouthLipGeo, matShoulder)));
    mouthLipGeo.dispose();

    const petalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.011 * S, -0.016 * S], [0.011 * S, -0.016 * S],
        [0.008 * S, 0.016 * S], [-0.008 * S, 0.016 * S]
    ], 0.014 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S }));
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const petal = makeMesh(`casing_crimp_petal_${i + 1}`, petalGeo, matBody);
        petal.position.set(Math.cos(a) * (L.rNeck + 0.004 * S), Math.sin(a) * (L.rNeck + 0.004 * S), L.zMouth - 0.022 * S);
        petal.rotation.set(Math.PI * 0.5, 0, a - Math.PI * 0.5);
        spinPivot.add(petal);
    }
    petalGeo.dispose();

    // Inner powder-soot bore liner & baffle
    const sootBaffleGeo = makeLatheProfile([
        [0, L.zShoulderEnd - 0.025 * S],
        [L.rInnerBore * 0.94, L.zShoulderEnd - 0.025 * S],
        [L.rInnerBore * 0.96, L.zMouth - 0.012 * S],
        [L.rInnerBore * 0.78, L.zMouth - 0.012 * S],
        [L.rInnerBore * 0.74, L.zShoulderEnd + 0.005 * S],
        [0, L.zShoulderEnd + 0.005 * S]
    ], 14);
    sootBaffleGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('casing_soot_baffle', sootBaffleGeo, matSoot)));
    sootBaffleGeo.dispose();

    // Stage 2: 4 radial recessed cooling/extractor vents around the shoulder transition
    const ventGeo = makeRecessedPanel(0.026 * S, 0.044 * S, 0.018 * S, 0.005 * S, 0.009 * S, 0.002 * S);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const rVent = (L.rBodyFront + L.rNeck) * 0.5 + 0.004 * S;
        const vent = makeMesh(`casing_shoulder_vent_${i + 1}`, ventGeo, matSoot);
        vent.position.set(Math.cos(a) * rVent, Math.sin(a) * rVent, (L.zBodyEnd + L.zShoulderEnd) * 0.5);
        vent.rotation.order = 'ZYX';
        vent.rotation.set(Math.PI * 0.5 - 0.32, 0, a - Math.PI * 0.5);
        spinPivot.add(vent);
    }
    ventGeo.dispose();

    // Stage 3: Twin cannelure crimp rings & spiral rubber sealing wrap
    const cannelureGeo = makeLatheProfile([
        [L.rBodyFront * 0.98, 0], [L.rBodyFront + 0.009 * S, 0.004 * S],
        [L.rBodyFront + 0.009 * S, 0.016 * S], [L.rBodyFront * 0.98, 0.020 * S]
    ], 18);
    cannelureGeo.rotateX(Math.PI * 0.5);
    for (const [ci, cz] of [[1, L.zBodyEnd - 0.045 * S], [2, L.zBeltEnd + 0.032 * S]]) {
        const ring = makeMesh(`casing_cannelure_ring_${ci}`, cannelureGeo, matShoulder);
        ring.position.set(0, 0, cz);
        spinPivot.add(ring);
    }
    cannelureGeo.dispose();

    const wrapPts = [];
    const wrapZ0 = L.zBeltEnd + 0.015 * S;
    const wrapZ1 = L.zBeltEnd + 0.085 * S;
    for (let k = 0; k <= 24; k++) {
        const t = k / 24;
        const ang = t * Math.PI * 4;
        const rW = L.rBodyRear - t * 0.004 * S + 0.003 * S;
        wrapPts.push([Math.cos(ang) * rW, Math.sin(ang) * rW, wrapZ0 + t * (wrapZ1 - wrapZ0)]);
    }
    const wrapGeo = makeTaperedTube(wrapPts, 0.006 * S, 24, 6, { profile: 'strap' });
    spinPivot.add(markNamedPart(makeMesh('casing_gasket_wrap', wrapGeo, matGasket)));
    wrapGeo.dispose();

    // Stage 3: Parameterized longitudinal fluted body ribs (structure knob adds/removes meshes)
    if (fluteCount > 0) {
        const fluteLen = (L.zBodyEnd - L.zBeltEnd) * 0.62;
        const fluteMidZ = L.zBeltEnd + (L.zBodyEnd - L.zBeltEnd) * 0.56;
        const rMidBody = (L.rBodyRear + L.rBodyFront) * 0.5;
        const fluteGeo = makeRoundedBox(0.014 * S, 0.014 * S, fluteLen, 0.004 * S, 2, 2.4);
        const phase = (fluteCount % 4 === 0) ? (Math.PI / fluteCount) : 0;
        for (let i = 0; i < fluteCount; i++) {
            const a = (i / fluteCount) * Math.PI * 2 + phase;
            const rib = makeMesh(`casing_body_flute_${i + 1}`, fluteGeo, matShoulder);
            rib.position.set(Math.cos(a) * (rMidBody + 0.002 * S), Math.sin(a) * (rMidBody + 0.002 * S), fluteMidZ);
            rib.rotation.z = a;
            spinPivot.add(rib);
        }
        fluteGeo.dispose();
    }

    // Stage 3: Caliber & lot stencil decal on unobstructed +Y top face
    const matStencil = makeCanvasDecal('mat_casing_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232A';
        ctx2d.fillRect(0, 0, w, h * 0.20);
        ctx2d.fillRect(0, h * 0.80, w, h * 0.20);
        ctx2d.fillStyle = '#FF9E2C';
        for (let x = 8; x < w; x += 28) {
            ctx2d.fillRect(x, h * 0.04, 14, h * 0.12);
            ctx2d.fillRect(x, h * 0.84, 14, h * 0.12);
        }
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 40px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('50 CAL · LOT-07', w * 0.5, h * 0.5, w * 0.90);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.20 });
    mountSurfaceDecal('casing_caliber_stencil', mainHull, matStencil, [0.068 * S, 0.12 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto',
        offsetUV: [0, 0.04 * S], parent: spinPivot
    });

    // Stage 4: Belted magnum locking collar & 6 machined extractor lugs (-Z rear hero detail)
    const beltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBelt * 0.92, L.zGrooveEnd + 0.008 * S],
        [L.rBelt + 0.007 * S, L.zGrooveEnd + 0.016 * S],
        [L.rBelt + 0.007 * S, L.zBeltEnd - 0.012 * S],
        [L.rBelt * 0.92, L.zBeltEnd - 0.004 * S]
    ], 18));
    beltGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('casing_magnum_belt', beltGeo, matBody)));
    beltGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.014 * S, -0.018 * S], [0.014 * S, -0.018 * S],
        [0.010 * S, 0.018 * S], [-0.010 * S, 0.018 * S]
    ], 0.016 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S }));
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const lug = makeMesh(`casing_belt_lug_${i + 1}`, lugGeo, matShoulder);
        lug.position.set(Math.cos(a) * (L.rBelt + 0.004 * S), Math.sin(a) * (L.rBelt + 0.004 * S), (L.zGrooveEnd + L.zBeltEnd) * 0.5);
        lug.rotation.set(Math.PI * 0.5, 0, a - Math.PI * 0.5);
        spinPivot.add(lug);
    }
    lugGeo.dispose();

    // Stage 4: Recessed primer pocket, copper percussion primer cap & firing-pin dimple
    const pocketGeo = makeRecessedPanel(L.rPrimer * 2.15, L.rPrimer * 2.15, 0.022 * S, 0.009 * S, 0.014 * S, 0.003 * S, { face: '-z' });
    const primerPocket = markNamedPart(makeMesh('casing_primer_pocket', pocketGeo, matSoot));
    primerPocket.position.set(0, 0, L.zRear + 0.008 * S);
    spinPivot.add(primerPocket);
    pocketGeo.dispose();

    const primerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPrimer * 0.92, 0], [L.rPrimer, 0.004 * S],
        [L.rPrimer, 0.014 * S], [0, 0.014 * S]
    ], 16));
    primerGeo.rotateX(Math.PI * 0.5);
    const primerCap = markNamedPart(makeMesh('casing_primer_cap', primerGeo, matPrimer));
    primerCap.position.set(0, 0, L.zRear - 0.002 * S);
    spinPivot.add(primerCap);
    primerGeo.dispose();

    const dimpleGeo = makeLatheProfile([
        [0, 0], [L.rPrimer * 0.38, 0.004 * S], [L.rPrimer * 0.42, 0.010 * S], [0, 0.010 * S]
    ], 12);
    dimpleGeo.rotateX(Math.PI * 0.5);
    const firingDimple = markNamedPart(makeMesh('casing_firing_dimple', dimpleGeo, matSoot));
    firingDimple.position.set(0, 0, L.zRear - 0.005 * S);
    spinPivot.add(firingDimple);
    dimpleGeo.dispose();

    // Stage 4: Circular headstamp engraving decal on rear base (-Z face)
    const matHeadstamp = makeCanvasDecal('mat_casing_headstamp', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.strokeStyle = '#3B2D18';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.25, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#2A1F10';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OP3D', cx, cy - w * 0.34, w * 0.42);
        ctx2d.fillText('2026', cx, cy + w * 0.34, w * 0.42);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.30 });
    const headstampDiam = L.rRim * 1.72;
    mountSurfaceDecal('casing_headstamp_decal', mainHull, matHeadstamp, [headstampDiam, headstampDiam], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: spinPivot
    });

    // Optional thermal/tracer core inside mouth collar (core_pivot)
    if (hasHeatCore) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.zMouth - 0.020 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: -30, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const emberRingGeo = new THREE.TorusGeometry(L.rInnerBore * 0.82, 0.008 * S, 8, 18);
        corePivot.add(makeMesh('casing_heat_core_ring', emberRingGeo, matCore, false));
        emberRingGeo.dispose();

        const sparkGeo = makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0));
        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2;
            const spark = makeMesh(`casing_ember_spark_${i + 1}`, sparkGeo, matCore, false);
            spark.position.set(Math.cos(a) * L.rInnerBore * 0.65, Math.sin(a) * L.rInnerBore * 0.65, 0.012 * S);
            corePivot.add(spark);
        }
        sparkGeo.dispose();
    }

    addSocket('nose_hit', animGroup, [0, 0, L.zMouth + 0.004 * S], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, L.zRear - 0.012 * S], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_projectile_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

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