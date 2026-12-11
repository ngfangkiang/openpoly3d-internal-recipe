// Asset: artillery_shell_casing | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
// 4-Stage Precision Artillery Shell Casing (Heavy Rim & Primer -> Tapered Brass Body & Driving Bands -> Stepped Shoulder & Vents -> Crimped Mouth / Cap)
export const meta = {
    id: 'artillery_shell_casing',
    name: 'Artillery Shell Casing',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'energy_core'],
    sceneTags: ['projectile', 'artillery', 'shell', 'casing', 'ordnance', 'brass', 'military', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'polished_brass', options: ['polished_brass', 'aged_bronze', 'steel_ordnance'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        casingLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.58, max: 1.00, step: 0.06 },
        mouthStyle: { type: 'select', group: 'structure', default: 'spent_open', options: ['spent_open', 'practice_capped', 'tracer_sealed'] },
        hasThermalCore: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: '155mm Brass Casing', values: { finish: 'polished_brass', accentColor: '', casingLength: 0.78, mouthStyle: 'spent_open', hasThermalCore: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Shell', values: { finish: 'aged_bronze', accentColor: '', casingLength: 0.58, mouthStyle: 'spent_open', hasThermalCore: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Practice Round', values: { finish: 'steel_ordnance', accentColor: '', casingLength: 1.00, mouthStyle: 'practice_capped', hasThermalCore: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Hot-Ejected Ember Shell', values: { finish: 'aged_bronze', accentColor: '#FF6B1A', casingLength: 0.84, mouthStyle: 'spent_open', hasThermalCore: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tracer-Sealed Casing', values: { finish: 'steel_ordnance', accentColor: '#00E5FF', casingLength: 0.72, mouthStyle: 'tracer_sealed', hasThermalCore: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['artillery_ammo_crate', 'field_howitzer_turret', 'spent_brass_pile', 'ordnance_transport_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, inferPropVfxRoleProfile,
        makeLatheProfile, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['polished_brass', 'aged_bronze', 'steel_ordnance'], 'polished_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const casingLength = clamp(options.casingLength, 0.58, 1.00, 0.78);
    const mouthStyle = pick(options.mouthStyle, ['spent_open', 'practice_capped', 'tracer_sealed'], 'spent_open');
    const hasThermalCore = options.hasThermalCore !== undefined ? Boolean(options.hasThermalCore) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, casingLength, mouthStyle, hasThermalCore, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'epic'
    });

    const PALETTES = {
        polished_brass: { body: '#D4A24C', band: '#B86B3A', hardware: '#48505C', wrap: '#4E3929', cap: '#2F6FD6', seal: '#C93B4B', glow: '#FF9E2C' },
        aged_bronze: { body: '#A87D43', band: '#8F5632', hardware: '#3A414A', wrap: '#3B2B22', cap: '#3B8C5A', seal: '#B5383E', glow: '#FF6B1A' },
        steel_ordnance: { body: '#9AA6B4', band: '#D4A24C', hardware: '#363D47', wrap: '#3E4652', cap: '#2F6FD6', seal: '#D9483B', glow: '#00E5FF' }
    };
    const pal = PALETTES[finish] || PALETTES.polished_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const lenTotal = casingLength * S;
    const halfL = lenTotal * 0.5;
    const baseZ = -halfL + 0.030 * S;
    const rimEndZ = baseZ + 0.034 * S;
    const grooveEndZ = rimEndZ + 0.022 * S;
    const shoulderStartZ = halfL * 0.22;
    const shoulderEndZ = halfL * 0.52;
    const mouthZ = mouthStyle === 'spent_open' ? halfL : halfL - 0.095 * S;
    const tipZ = mouthStyle === 'practice_capped' ? halfL + 0.025 * S : halfL;

    const L = strictLayout({
        S, lenTotal, halfL, baseZ, rimEndZ, grooveEndZ,
        shoulderStartZ, shoulderEndZ, mouthZ, tipZ,
        rRim: 0.098 * S,
        rGroove: 0.072 * S,
        rBodyRear: 0.088 * S,
        rBodyFront: 0.078 * S,
        rNeck: 0.048 * S,
        rMouthInner: 0.035 * S,
        rPrimer: 0.032 * S
    });

    const matBrass = makeMat('mat_casing_body', 'primary_surface', {
        color: pal.body, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matBand = makeMat('mat_casing_band', 'metal_hardware', {
        color: pal.band, roughness: 0.29, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_y'
    });
    const matHardware = makeMat('mat_casing_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82, aoAxis: 'radial_y'
    });
    const matWrap = makeMat('mat_casing_wrap', 'secondary_trim', {
        color: pal.wrap, roughness: 0.78, metalness: 0.04, microKind: 'leather', aoAxis: 'uniform'
    });
    const matSoot = makeMat('mat_casing_soot', 'stone_mineral', {
        color: '#2A2D33', roughness: 0.90, metalness: 0.02, aoAxis: 'uniform'
    });
    const matCap = makeMat('mat_casing_cap', 'cloth_accent', {
        color: mouthStyle === 'tracer_sealed' ? pal.seal : pal.cap,
        roughness: 0.42, metalness: 0.14, aoAxis: 'radial_y'
    });
    const matGlow = makeMat('mat_casing_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.polished_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_casing_body) matByName.mat_casing_body.color.set(p.body);
        if (matByName.mat_casing_band) matByName.mat_casing_band.color.set(p.band);
        if (matByName.mat_casing_hardware) matByName.mat_casing_hardware.color.set(p.hardware);
        if (matByName.mat_casing_wrap) matByName.mat_casing_wrap.color.set(p.wrap);
        if (matByName.mat_casing_cap) {
            matByName.mat_casing_cap.color.set(applied.mouthStyle === 'tracer_sealed' ? p.seal : p.cap);
        }
        if (matByName.mat_casing_core) {
            matByName.mat_casing_core.color.set(g);
            setDayEmissive(matByName.mat_casing_core, g, 0.38);
            setNightEmissive(matByName.mat_casing_core, g, 1.55);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: roleProfile.idleMotion
    }));

    // Stage 3 & 4 Core: Watertight Lathe Casing Body (Extractor Rim -> Groove -> Tapered Body -> Bottleneck Shoulder -> Hollow Recessed Mouth)
    const bodyProfile = [
        [0, L.baseZ],
        [L.rRim * 0.88, L.baseZ],
        [L.rRim, L.baseZ + 0.008 * S],
        [L.rRim, L.rimEndZ - 0.006 * S],
        [L.rRim * 0.90, L.rimEndZ],
        [L.rGroove, L.rimEndZ + 0.005 * S],
        [L.rGroove, L.grooveEndZ - 0.004 * S],
        [L.rBodyRear, L.grooveEndZ + 0.008 * S],
        [L.rBodyRear * 0.97, L.grooveEndZ + (L.shoulderStartZ - L.grooveEndZ) * 0.35],
        [L.rBodyFront * 1.04, L.grooveEndZ + (L.shoulderStartZ - L.grooveEndZ) * 0.72],
        [L.rBodyFront, L.shoulderStartZ],
        [L.rBodyFront * 0.86, L.shoulderStartZ + (L.shoulderEndZ - L.shoulderStartZ) * 0.38],
        [L.rNeck * 1.12, L.shoulderEndZ - 0.012 * S],
        [L.rNeck, L.shoulderEndZ],
        [L.rNeck * 1.02, L.mouthZ - 0.016 * S],
        [L.rNeck * 1.07, L.mouthZ - 0.005 * S],
        [L.rNeck * 1.02, L.mouthZ],
        [L.rMouthInner + 0.004 * S, L.mouthZ],
        [L.rMouthInner, L.mouthZ - 0.008 * S],
        [L.rMouthInner * 0.94, L.shoulderEndZ],
        [L.rMouthInner * 0.86, L.shoulderStartZ + 0.015 * S],
        [0, L.shoulderStartZ + 0.015 * S]
    ];
    const bodyGeo = bakeConvexEdgeHighlight(makeLatheProfile(bodyProfile, 24), 0.12);
    bodyGeo.rotateX(Math.PI * 0.5);
    const bodyMesh = markNamedPart(makeMesh('casing_main_body', bodyGeo, matBrass));
    spinPivot.add(bodyMesh);
    bodyGeo.dispose();

    // Inner carbon-scored powder chamber floor
    const sootGeo = makeLatheProfile([
        [0, 0], [L.rMouthInner * 0.88, 0], [L.rMouthInner * 0.84, 0.016 * S], [0, 0.016 * S]
    ], 16);
    sootGeo.rotateX(Math.PI * 0.5);
    const sootMesh = makeMesh('casing_bore_soot', sootGeo, matSoot);
    sootMesh.position.set(0, 0, L.shoulderStartZ + 0.012 * S);
    spinPivot.add(sootMesh);
    sootGeo.dispose();

    // Dual proud copper/brass obturator driving bands
    const midSpan = L.shoulderStartZ - L.grooveEndZ;
    const bandZ1 = L.grooveEndZ + midSpan * 0.30;
    const bandZ2 = L.grooveEndZ + midSpan * 0.74;
    const rBandBase = (L.rBodyRear + L.rBodyFront) * 0.5;
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [rBandBase * 0.92, 0],
        [rBandBase + 0.011 * S, 0.006 * S],
        [rBandBase + 0.012 * S, 0.016 * S],
        [rBandBase + 0.006 * S, 0.022 * S],
        [rBandBase + 0.012 * S, 0.028 * S],
        [rBandBase + 0.011 * S, 0.038 * S],
        [rBandBase * 0.92, 0.044 * S]
    ], 20), 0.14);
    bandGeo.rotateX(Math.PI * 0.5);
    for (const [bi, bz] of [[1, bandZ1 - 0.022 * S], [2, bandZ2 - 0.022 * S]]) {
        const band = markNamedPart(makeMesh(`casing_driving_band_${bi}`, bandGeo, matBand));
        band.position.set(0, 0, bz);
        spinPivot.add(band);
    }
    bandGeo.dispose();

    // Stage 2: Stepped shoulder reinforcement collar + 4 recessed gas-check vents
    const collarLen = (L.shoulderEndZ - L.shoulderStartZ) * 0.58;
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.95, 0],
        [L.rBodyFront * 0.98, 0.010 * S],
        [L.rBodyFront * 0.94, collarLen * 0.52],
        [L.rNeck * 1.24, collarLen - 0.006 * S],
        [L.rNeck * 0.95, collarLen]
    ], 18), 0.14);
    collarGeo.rotateX(Math.PI * 0.5);
    const collarMesh = markNamedPart(makeMesh('casing_shoulder_collar', collarGeo, matHardware));
    collarMesh.position.set(0, 0, L.shoulderStartZ + (L.shoulderEndZ - L.shoulderStartZ) * 0.24);
    spinPivot.add(collarMesh);
    collarGeo.dispose();

    const ventGeo = makeRecessedPanel(0.024 * S, 0.044 * S, 0.018 * S, 0.004 * S, 0.008 * S, 0.002 * S);
    const ventZ = L.shoulderStartZ + (L.shoulderEndZ - L.shoulderStartZ) * 0.48;
    const rVent = L.rBodyFront * 0.78;
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const vent = makeMesh(`casing_shoulder_vent_${i + 1}`, ventGeo, matHardware);
        vent.position.set(Math.cos(a) * rVent, Math.sin(a) * rVent, ventZ);
        vent.rotation.set(Math.PI * 0.5, 0, a - Math.PI * 0.5);
        spinPivot.add(vent);
    }
    ventGeo.dispose();

    // Stage 3: Spiral heat-shield / handling grip wrap + 4 longitudinal ribs
    const wrapStartZ = L.grooveEndZ + 0.018 * S;
    const wrapSpanZ = Math.max(0.07 * S, (bandZ1 - 0.026 * S) - wrapStartZ);
    const wrapPts = [];
    for (let k = 0; k <= 24; k++) {
        const t = k / 24;
        const ang = t * Math.PI * 6;
        const r = L.rBodyRear - t * 0.004 * S + 0.003 * S;
        wrapPts.push([Math.cos(ang) * r, Math.sin(ang) * r, wrapStartZ + t * wrapSpanZ]);
    }
    const wrapGeo = makeTaperedTube(wrapPts, 0.007 * S, 24, 6, { profile: 'strap' });
    spinPivot.add(markNamedPart(makeMesh('casing_grip_wrap', wrapGeo, matWrap)));
    wrapGeo.dispose();

    const ribLen = Math.max(0.08 * S, (bandZ2 - bandZ1) - 0.042 * S);
    const ribMidZ = (bandZ1 + bandZ2) * 0.5;
    const ribGeo = makeRoundedBox(0.009 * S, 0.009 * S, ribLen, 0.0025 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const rib = makeMesh(`casing_body_rib_${i + 1}`, ribGeo, matHardware);
        rib.position.set(Math.cos(a) * (rBandBase - 0.001 * S), Math.sin(a) * (rBandBase - 0.001 * S), ribMidZ);
        rib.rotation.z = a;
        spinPivot.add(rib);
    }
    ribGeo.dispose();

    // 4 sculpted neck crimp flutes bridging shoulder to mouth
    const neckLen = Math.max(0.05 * S, L.mouthZ - L.shoulderEndZ - 0.018 * S);
    const fluteGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [neckLen, 0], [neckLen * 0.88, 0.014 * S], [0.012 * S, 0.016 * S]
    ], 0.010 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.003 * S }));
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5;
        const flute = makeMesh(`casing_neck_flute_${i + 1}`, fluteGeo, matBand);
        flute.rotation.order = 'ZYX';
        flute.rotation.set(0, 0, a);
        flute.position.set(Math.cos(a) * (L.rNeck - 0.004 * S), Math.sin(a) * (L.rNeck - 0.004 * S), L.shoulderEndZ + 0.008 * S);
        spinPivot.add(flute);
    }
    fluteGeo.dispose();

    // Stage 4: Rear extractor lugs (with subtle helical cant), rim bolts, and recessed primer assembly
    const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.068 * S, 0], [0.056 * S, 0.022 * S], [0.012 * S, 0.026 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S }));
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const lug = markNamedPart(makeMesh(`casing_base_lug_${i + 1}`, lugGeo, matHardware));
        lug.rotation.order = 'ZYX';
        lug.rotation.set(0.07, 0, a);
        lug.position.set(Math.cos(a) * (L.rBodyRear - 0.008 * S), Math.sin(a) * (L.rBodyRear - 0.008 * S), L.rimEndZ + 0.004 * S);
        spinPivot.add(lug);
    }
    lugGeo.dispose();

    const rivetGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.012 * S, 6);
    rivetGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const rBolt = L.rRim * 0.68;
        const rivet = makeMesh(`casing_rim_rivet_${i + 1}`, rivetGeo, matHardware);
        rivet.position.set(Math.cos(a) * rBolt, Math.sin(a) * rBolt, L.baseZ - 0.002 * S);
        spinPivot.add(rivet);
    }
    rivetGeo.dispose();

    const primerHouseGeo = makeRecessedPanel(L.rPrimer * 2.1, L.rPrimer * 2.1, 0.032 * S, 0.008 * S, 0.015 * S, 0.003 * S);
    const primerHouse = markNamedPart(makeMesh('casing_primer_housing', primerHouseGeo, matHardware));
    primerHouse.rotation.y = Math.PI;
    primerHouse.position.set(0, 0, L.baseZ - 0.008 * S);
    spinPivot.add(primerHouse);
    primerHouseGeo.dispose();

    const primerCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPrimer * 0.62, 0], [L.rPrimer * 0.66, 0.010 * S],
        [L.rPrimer * 0.30, 0.012 * S], [L.rPrimer * 0.14, 0.007 * S], [0, 0.007 * S]
    ], 14), 0.14);
    primerCapGeo.rotateX(-Math.PI * 0.5);
    const primerCap = markNamedPart(makeMesh('casing_primer_cap', primerCapGeo, matBand));
    primerCap.position.set(0, 0, L.baseZ - 0.008 * S);
    spinPivot.add(primerCap);
    primerCapGeo.dispose();

    const primerRingGeo = makeLatheProfile([
        [L.rPrimer * 0.92, 0], [L.rPrimer * 1.28, 0.004 * S],
        [L.rPrimer * 1.28, 0.012 * S], [L.rPrimer * 0.92, 0.016 * S]
    ], 16);
    primerRingGeo.rotateX(Math.PI * 0.5);
    const primerRing = makeMesh('casing_primer_ring', primerRingGeo, matBand);
    primerRing.position.set(0, 0, L.baseZ - 0.012 * S);
    spinPivot.add(primerRing);
    primerRingGeo.dispose();

    // Stage 1: Mouth Variant Geometry (Spent Crimped Lip | Inert Practice Cap | Tracer Seal)
    if (mouthStyle === 'spent_open') {
        const lipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rMouthInner * 0.96, 0], [L.rNeck * 1.12, 0.005 * S],
            [L.rNeck * 1.10, 0.016 * S], [L.rMouthInner * 0.98, 0.018 * S]
        ], 18), 0.14);
        lipGeo.rotateX(Math.PI * 0.5);
        const lip = markNamedPart(makeMesh('casing_mouth_lip', lipGeo, matBand));
        lip.position.set(0, 0, L.mouthZ - 0.016 * S);
        spinPivot.add(lip);
        lipGeo.dispose();

        const petalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0], [0.022 * S, 0], [0.026 * S, 0.012 * S], [0.006 * S, 0.010 * S]
        ], 0.008 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.002 * S }));
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const petal = makeMesh(`casing_crimp_petal_${i + 1}`, petalGeo, matBrass);
            petal.rotation.order = 'ZYX';
            petal.rotation.set(0, 0, a);
            petal.position.set(Math.cos(a) * (L.rNeck * 0.94), Math.sin(a) * (L.rNeck * 0.94), L.mouthZ - 0.024 * S);
            spinPivot.add(petal);
        }
        petalGeo.dispose();
    } else if (mouthStyle === 'practice_capped') {
        const capLen = L.tipZ - L.mouthZ + 0.016 * S;
        const ogiveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rNeck * 0.96, 0], [L.rNeck * 1.06, 0.014 * S],
            [L.rNeck * 1.02, capLen * 0.42], [L.rNeck * 0.72, capLen * 0.78],
            [L.rNeck * 0.36, capLen], [0, capLen]
        ], 18), 0.14);
        ogiveGeo.rotateX(Math.PI * 0.5);
        const ogive = markNamedPart(makeMesh('casing_practice_nose', ogiveGeo, matCap));
        ogive.position.set(0, 0, L.mouthZ - 0.016 * S);
        spinPivot.add(ogive);
        ogiveGeo.dispose();

        const tipSocketGeo = makeRecessedPanel(0.026 * S, 0.026 * S, 0.018 * S, 0.005 * S, 0.009 * S, 0.002 * S);
        const tipSocket = markNamedPart(makeMesh('casing_nose_socket', tipSocketGeo, matHardware));
        tipSocket.position.set(0, 0, L.tipZ - 0.008 * S);
        spinPivot.add(tipSocket);
        tipSocketGeo.dispose();

        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0], [0.055 * S, 0], [0.042 * S, 0.024 * S], [0.010 * S, 0.018 * S]
        ], 0.008 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.002 * S }));
        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2;
            const fin = makeMesh(`casing_nose_fin_${i + 1}`, finGeo, matHardware);
            fin.rotation.order = 'ZYX';
            fin.rotation.set(0, 0, a);
            fin.position.set(Math.cos(a) * (L.rNeck * 0.88), Math.sin(a) * (L.rNeck * 0.88), L.mouthZ + 0.006 * S);
            spinPivot.add(fin);
        }
        finGeo.dispose();
    } else {
        const sealLen = L.tipZ - L.mouthZ + 0.014 * S;
        const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rNeck * 0.94, 0], [L.rNeck * 1.08, 0.016 * S],
            [L.rNeck * 0.98, sealLen * 0.72], [L.rNeck * 0.68, sealLen], [0, sealLen]
        ], 18), 0.14);
        sealGeo.rotateX(Math.PI * 0.5);
        const seal = markNamedPart(makeMesh('casing_tracer_plug', sealGeo, matCap));
        seal.position.set(0, 0, L.mouthZ - 0.014 * S);
        spinPivot.add(seal);
        sealGeo.dispose();

        const clampGeo = makeRoundedBox(0.010 * S, 0.014 * S, 0.044 * S, 0.0025 * S, 1, 2.4);
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const clampMesh = makeMesh(`casing_seal_clamp_${i + 1}`, clampGeo, matHardware);
            clampMesh.position.set(Math.cos(a) * (L.rNeck * 0.98), Math.sin(a) * (L.rNeck * 0.98), L.mouthZ + 0.018 * S);
            clampMesh.rotation.z = a;
            spinPivot.add(clampMesh);
        }
        clampGeo.dispose();
    }

    // Decals: High-contrast military caliber stencil (+Y) and hazard lot band (+X) on unobstructed mid-body
    const matStencil = makeCanvasDecal('mat_casing_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2228';
        ctx2d.fillRect(16, 14, w - 32, 22);
        ctx2d.fillRect(16, h - 36, w - 32, 22);
        ctx2d.fillStyle = '#F5C542';
        for (let x = 24; x < w - 40; x += 48) {
            ctx2d.fillRect(x, 18, 22, 14);
        }
        ctx2d.fillStyle = '#1E2228';
        ctx2d.font = 'bold 64px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('155MM HE', w * 0.5, h * 0.44, w - 48);
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('LOT-04 · M107', w * 0.5, h * 0.70, w - 64);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.12 });
    mountSurfaceDecal('casing_caliber_stencil', bodyMesh, matStencil, [0.095 * S, 0.048 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', offsetUV: [0, -ribMidZ], parent: spinPivot
    });

    const matLotBadge = makeCanvasDecal('mat_casing_lot_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F5C542';
        ctx2d.fillRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#1E2228';
        ctx2d.fillRect(24, 24, w - 48, h - 48);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 48px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ORD-7', w * 0.5, h * 0.52, w - 64);
    }, { width: 256, height: 128, roughness: 0.46, metalness: 0.14 });
    mountSurfaceDecal('casing_lot_badge', bodyMesh, matLotBadge, [0.072 * S, 0.036 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', offsetUV: [ribMidZ, 0], parent: spinPivot
    });

    // Optional Thermal / Residual Breech Ember Core (core_pivot)
    if (hasThermalCore) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.mouthZ - 0.022 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: -32, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rNeck * 0.68, 0.0055 * S, 8, 18);
        corePivot.add(makeMesh('casing_thermal_ring', ringGeo, matGlow, false));
        ringGeo.dispose();

        const shardGeo = makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0));
        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2;
            const sh = makeMesh(`casing_ember_shard_${i + 1}`, shardGeo, matGlow, false);
            sh.position.set(Math.cos(a) * (L.rNeck * 0.56), Math.sin(a) * (L.rNeck * 0.56), 0.008 * S);
            corePivot.add(sh);
        }
        shardGeo.dispose();
    }

    addSocket('nose_hit', animGroup, [0, 0, L.tipZ], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, L.baseZ - 0.024 * S], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_projectile_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}