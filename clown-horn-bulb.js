// Asset: clown_horn_bulb | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center
// Primary: ribbed vinyl rubber squeeze-bulb + flared brass trumpet bell + optional handlebar clamp & double harmonic bell

export const meta = {
    id: 'clown_horn_bulb',
    name: 'Clown Horn Bulb',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'handheld_novelty', 'sound_trigger'],
    sceneTags: ['clown', 'horn', 'bulb', 'circus', 'carnival', 'comedy', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_circus', options: ['classic_circus', 'royal_carnival', 'candy_pastel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hornLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.32, step: 0.06 },
        hasHandleClamp: { type: 'boolean', group: 'structure', default: true },
        hasDoubleBell: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Circus Horn',
            values: { colorway: 'classic_circus', accentColor: '', hornLength: 1.0, hasHandleClamp: true, hasDoubleBell: false, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Squeaker',
            values: { colorway: 'candy_pastel', accentColor: '', hornLength: 0.78, hasHandleClamp: false, hasDoubleBell: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Twin-Tone Honker',
            values: { colorway: 'royal_carnival', accentColor: '', hornLength: 1.30, hasHandleClamp: true, hasDoubleBell: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Neon Carnival Honker',
            values: { colorway: 'classic_circus', accentColor: '#FF9E2C', hornLength: 1.06, hasHandleClamp: true, hasDoubleBell: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Handheld Twin-Bell',
            values: { colorway: 'royal_carnival', accentColor: '#00E5FF', hornLength: 0.94, hasHandleClamp: false, hasDoubleBell: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['circus_confetti_popper', 'jester_spring_box', 'carnival_star_token', 'unicycle_bell_pickup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeLatheProfile, makeRoundedBox, makeTaperedTube, makeStrutBetween,
        makeBonePivot, makeSkinnedTube, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_circus', 'royal_carnival', 'candy_pastel'], 'classic_circus');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hornLength = clamp(options.hornLength, 0.78, 1.32, 1.0);
    const hasHandleClamp = options.hasHandleClamp !== undefined ? Boolean(options.hasHandleClamp) : true;
    const hasDoubleBell = options.hasDoubleBell !== undefined ? Boolean(options.hasDoubleBell) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, hornLength, hasHandleClamp, hasDoubleBell, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'rare'
    });

    const PALETTES = {
        classic_circus: { bulb: '#D93848', brass: '#D4A24C', enamel: '#2F6FD6', cord: '#FFF6E5', iron: '#3A414A', glow: '#FF9E2C' },
        royal_carnival: { bulb: '#9B3AD8', brass: '#E2B34B', enamel: '#1FA89A', cord: '#F5E6C8', iron: '#343B46', glow: '#00E5FF' },
        candy_pastel: { bulb: '#FF6B8B', brass: '#C2CCD8', enamel: '#4CC9A0', cord: '#FFF8EC', iron: '#4B5563', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_circus;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bulbLen = 0.145 * S;
    const ferruleLen = 0.052 * S;
    const reedLen = 0.056 * S;
    const trumpetLen = 0.175 * S * hornLength;
    const rBulb = 0.078 * S;
    const rBell = 0.080 * S;
    const rFerrule = 0.036 * S;
    const rReed = 0.031 * S;
    const rMedallion = 0.024 * S;
    const rMiniBell = 0.048 * S;
    const rClamp = 0.024 * S;
    const yCenter = Math.max(rBulb, rBell) + (hasHandleClamp ? 0.014 * S : 0);

    const zBulbRear = -(bulbLen + ferruleLen * 0.5);
    const zFerruleRear = -ferruleLen * 0.5;
    const zFerruleFront = ferruleLen * 0.5;
    const zReedFront = zFerruleFront + reedLen;
    const zBellFront = zReedFront + trumpetLen;

    const L = strictLayout({
        S, hornLength, hasHandleClamp, hasDoubleBell,
        bulbLen, ferruleLen, reedLen, trumpetLen,
        rBulb, rBell, rFerrule, rReed, rMedallion, rMiniBell, rClamp,
        yCenter, zBulbRear, zFerruleRear, zFerruleFront, zReedFront, zBellFront
    });

    const matBulb = makeMat('mat_horn_bulb', 'primary_surface', {
        color: pal.bulb, roughness: 0.54, metalness: 0.02,
        microKind: 'rubber', aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_horn_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matKnurl = makeMat('mat_horn_knurl', 'metal_hardware', {
        color: pal.brass, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.85,
        microKind: 'knurled_grip'
    });
    const matEnamel = makeMat('mat_horn_enamel', 'secondary_trim', {
        color: pal.enamel, roughness: 0.16, metalness: 0.10, clearcoat: 0.55, clearcoatRoughness: 0.14
    });
    const matIron = makeMat('mat_horn_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.72, metalness: 0.42, hdrMetalness: 0.75
    });
    const matCord = makeMat('mat_horn_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_horn_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_horn_badge_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.47;
        ctx.fillStyle = pal.enamel;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.06;
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const rad = i % 2 === 0 ? r * 0.68 : r * 0.30;
            const ang = (i * Math.PI) / 5 - Math.PI * 0.5;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.bulb;
        ctx.font = `900 ${Math.round(w * 0.17)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HONK', cx, cy + h * 0.02, w * 0.62);
    }, { size: 256, clipCircle: true, roughness: 0.22, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_circus;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_horn_bulb) matByName.mat_horn_bulb.color.set(p.bulb);
        if (matByName.mat_horn_brass) matByName.mat_horn_brass.color.set(p.brass);
        if (matByName.mat_horn_knurl) matByName.mat_horn_knurl.color.set(p.brass);
        if (matByName.mat_horn_enamel) matByName.mat_horn_enamel.color.set(p.enamel);
        if (matByName.mat_horn_iron) matByName.mat_horn_iron.color.set(p.iron);
        if (matByName.mat_horn_cord) matByName.mat_horn_cord.color.set(p.cord);
        if (matByName.mat_horn_glow) {
            matByName.mat_horn_glow.color.set(g);
            setDayEmissive(matByName.mat_horn_glow, g, 0.22);
            setNightEmissive(matByName.mat_horn_glow, g, 1.45);
        }
    });

    const segMain = lodSeg(20, 12);
    const segMed = lodSeg(14, 10);

    // 1. Primary: Tactile ribbed rubber squeeze-bulb (-Z)
    const bulbGeo = makeLatheProfile([
        [0, 0],
        [L.rBulb * 0.34, 0.004 * S],
        [L.rBulb * 0.72, L.bulbLen * 0.14],
        [L.rBulb * 0.96, L.bulbLen * 0.30],
        [L.rBulb * 1.02, L.bulbLen * 0.42],
        [L.rBulb * 0.95, L.bulbLen * 0.49],
        [L.rBulb * 1.03, L.bulbLen * 0.56],
        [L.rBulb * 0.94, L.bulbLen * 0.63],
        [L.rBulb * 0.97, L.bulbLen * 0.70],
        [L.rBulb * 0.78, L.bulbLen * 0.82],
        [L.rBulb * 0.52, L.bulbLen * 0.92],
        [L.rFerrule * 0.84, L.bulbLen + 0.016 * S],
        [0, L.bulbLen + 0.016 * S]
    ], segMain);
    const bulbMesh = markNamedPart(makeMesh('horn_rubber_bulb', bulbGeo, matBulb));
    bulbMesh.rotation.x = Math.PI * 0.5;
    bulbMesh.position.set(0, L.yCenter, L.zBulbRear);
    animGroup.add(bulbMesh);
    bulbGeo.dispose();

    // Rear brass air-intake end button (back_34 focal detail)
    const rearCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S], [L.rBulb * 0.26, -0.006 * S], [L.rBulb * 0.28, 0.005 * S],
        [L.rBulb * 0.22, 0.014 * S], [0, 0.014 * S]
    ], segMed));
    const rearCap = makeMesh('horn_bulb_rear_cap', rearCapGeo, matBrass);
    rearCap.rotation.x = Math.PI * 0.5;
    rearCap.position.set(0, L.yCenter, L.zBulbRear);
    animGroup.add(rearCap);
    rearCapGeo.dispose();

    // 2. Secondary: Brass compression ferrule & knurled grip collar
    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.004 * S],
        [L.rFerrule * 1.08, -0.004 * S],
        [L.rFerrule * 1.16, 0.006 * S],
        [L.rFerrule * 1.16, 0.014 * S],
        [L.rFerrule * 0.98, 0.018 * S],
        [L.rFerrule * 0.98, L.ferruleLen - 0.014 * S],
        [L.rFerrule * 1.14, L.ferruleLen - 0.008 * S],
        [L.rFerrule * 1.14, L.ferruleLen],
        [0, L.ferruleLen]
    ], segMain));
    const ferruleMesh = markNamedPart(makeMesh('horn_brass_ferrule', ferruleGeo, matKnurl));
    ferruleMesh.rotation.x = Math.PI * 0.5;
    ferruleMesh.position.set(0, L.yCenter, L.zFerruleRear);
    animGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    // Enamel circus contrast stripe band around ferrule waist (stepped clear of ferrule)
    const enamelBandGeo = makeLatheProfile([
        [L.rFerrule * 0.96, 0.019 * S],
        [L.rFerrule * 1.07, 0.021 * S],
        [L.rFerrule * 1.07, L.ferruleLen - 0.015 * S],
        [L.rFerrule * 0.96, L.ferruleLen - 0.013 * S]
    ], segMain);
    const enamelBand = makeMesh('horn_enamel_band', enamelBandGeo, matEnamel);
    enamelBand.rotation.x = Math.PI * 0.5;
    enamelBand.position.set(0, L.yCenter, L.zFerruleRear);
    animGroup.add(enamelBand);
    enamelBandGeo.dispose();

    // 6 perimeter brass compression bolts around front ferrule flange
    const rivetGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3 + Math.PI / 6;
        const rv = makeMesh(`horn_ferrule_rivet_${i + 1}`, rivetGeo, matBrass);
        rv.position.set(
            Math.cos(ang) * L.rFerrule * 1.15,
            L.yCenter + Math.sin(ang) * L.rFerrule * 1.15,
            L.zFerruleRear + 0.010 * S
        );
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    // Reed housing chamber
    const reedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S],
        [L.rReed * 1.06, -0.012 * S],
        [L.rReed * 1.06, L.reedLen * 0.85],
        [L.rReed * 0.92, L.reedLen + 0.012 * S],
        [0, L.reedLen + 0.012 * S]
    ], segMain));
    const reedMesh = markNamedPart(makeMesh('horn_reed_housing', reedGeo, matBrass));
    reedMesh.rotation.x = Math.PI * 0.5;
    reedMesh.position.set(0, L.yCenter, L.zFerruleFront);
    animGroup.add(reedMesh);
    reedGeo.dispose();

    // Top circus crest medallion + 256px HONK star decal
    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S], [L.rMedallion * 0.72, -0.012 * S],
        [L.rMedallion * 1.04, 0.002 * S], [L.rMedallion * 1.04, 0.012 * S],
        [L.rMedallion * 0.88, 0.016 * S], [0, 0.016 * S]
    ], segMed));
    const medMesh = markNamedPart(makeMesh('horn_crest_medallion', medGeo, matBrass));
    medMesh.position.set(0, L.yCenter + L.rReed, L.zFerruleFront + L.reedLen * 0.48);
    animGroup.add(medMesh);
    medGeo.dispose();

    const decalD = L.rMedallion * 1.50;
    mountSurfaceDecal('horn_crest_decal', medMesh, matBadgeDecal, [decalD, decalD], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // 3. Primary: Swept flared brass trumpet bell (+Z)
    const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S],
        [L.rReed * 0.78, -0.014 * S],
        [L.rReed * 0.72, L.trumpetLen * 0.20],
        [L.rReed * 0.84, L.trumpetLen * 0.46],
        [L.rBell * 0.46, L.trumpetLen * 0.68],
        [L.rBell * 0.74, L.trumpetLen * 0.84],
        [L.rBell * 0.98, L.trumpetLen * 0.94],
        [L.rBell * 1.04, L.trumpetLen * 0.98],
        [L.rBell * 0.98, L.trumpetLen],
        [L.rBell * 0.86, L.trumpetLen],
        [L.rBell * 0.82, L.trumpetLen * 0.93],
        [L.rBell * 0.34, L.trumpetLen * 0.56],
        [0, L.trumpetLen * 0.48]
    ], segMain));
    const bellMesh = markNamedPart(makeMesh('horn_trumpet_bell', bellGeo, matBrass));
    bellMesh.rotation.x = Math.PI * 0.5;
    bellMesh.position.set(0, L.yCenter, L.zReedFront);
    animGroup.add(bellMesh);
    bellGeo.dispose();

    // Dark recessed inner acoustic throat & central reed baffle cone
    const throatGeo = makeLatheProfile([
        [0, L.trumpetLen * 0.46],
        [L.rBell * 0.30, L.trumpetLen * 0.56],
        [L.rBell * 0.76, L.trumpetLen * 0.91],
        [L.rBell * 0.70, L.trumpetLen * 0.91],
        [L.rBell * 0.24, L.trumpetLen * 0.56],
        [0, L.trumpetLen * 0.52]
    ], segMed);
    const throatMesh = makeMesh('horn_inner_throat', throatGeo, matIron, false);
    throatMesh.rotation.x = Math.PI * 0.5;
    throatMesh.position.set(0, L.yCenter, L.zReedFront);
    animGroup.add(throatMesh);
    throatGeo.dispose();

    const baffleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.trumpetLen * 0.48], [L.rReed * 0.44, L.trumpetLen * 0.50],
        [L.rReed * 0.36, L.trumpetLen * 0.64], [0, L.trumpetLen * 0.68]
    ], 10));
    const baffleMesh = makeMesh('horn_reed_baffle', baffleGeo, matBrass);
    baffleMesh.rotation.x = Math.PI * 0.5;
    baffleMesh.position.set(0, L.yCenter, L.zReedFront);
    animGroup.add(baffleMesh);
    baffleGeo.dispose();

    // 8 localized carnival marquee pips around outer bell collar (<= 8% accent emissive)
    const pipGeo = new THREE.SphereGeometry(0.0068 * S, 8, 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) * 0.25;
        const pip = makeMesh(`horn_marquee_pip_${i + 1}`, pipGeo, matGlow, false);
        pip.position.set(
            Math.cos(ang) * L.rBell * 0.96,
            L.yCenter + Math.sin(ang) * L.rBell * 0.96,
            L.zReedFront + L.trumpetLen * 0.935
        );
        animGroup.add(pip);
    }
    pipGeo.dispose();

    // 4. Tertiary: Skinned braided circus tassel hanging from side ferrule eyelet
    const eyeletGeo = new THREE.TorusGeometry(0.010 * S, 0.003 * S, 6, 10);
    const eyelet = makeMesh('horn_tassel_eyelet', eyeletGeo, matBrass);
    eyelet.position.set(-L.rFerrule * 1.02, L.yCenter - L.rFerrule * 0.36, L.zFerruleRear + L.ferruleLen * 0.5);
    eyelet.rotation.y = Math.PI * 0.5;
    animGroup.add(eyelet);
    eyeletGeo.dispose();

    const tasselPivot = makeBonePivot('tassel_pivot', animGroup, [
        -L.rFerrule * 1.08, L.yCenter - L.rFerrule * 0.44, L.zFerruleRear + L.ferruleLen * 0.5
    ], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-35, 35], z: [-35, 35] }
    });
    const tasselPts = [
        [0, 0.004 * S, 0],
        [-0.010 * S, -0.018 * S, -0.004 * S],
        [-0.016 * S, -0.038 * S, -0.010 * S],
        [-0.014 * S, -0.056 * S, -0.014 * S]
    ];
    const tasselRig = makeSkinnedTube('horn_tassel_cord', tasselPts, [0.0042 * S, 0.0038 * S, 0.0040 * S, 0.0065 * S], matCord, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, tubularSeg: 10, radialSeg: 6
    });
    const pomGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
    const pomMesh = makeMesh('horn_tassel_pom', pomGeo, matEnamel);
    pomMesh.position.set(tasselRig.tipLocalPos[0], tasselRig.tipLocalPos[1], tasselRig.tipLocalPos[2]);
    tasselRig.tipBone.add(pomMesh);
    pomGeo.dispose();

    // 5. Optional Structure A: Handlebar mounting clamp & asymmetric brass wingnut
    if (hasHandleClamp) {
        const zClamp = L.zFerruleFront + L.reedLen * 0.48;
        const yClampCenter = L.yCenter - L.rReed - L.rClamp - 0.018 * S;

        const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.030 * S, 0.034 * S, 0.006 * S, 2, 2.3));
        const saddle = markNamedPart(makeMesh('horn_clamp_saddle', saddleGeo, matBrass));
        saddle.position.set(0, L.yCenter - L.rReed - 0.005 * S, zClamp);
        animGroup.add(saddle);
        saddleGeo.dispose();

        const cRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rClamp, 0.0068 * S, 8, segMed));
        const cRing = markNamedPart(makeMesh('horn_clamp_ring', cRingGeo, matBrass));
        cRing.position.set(0, yClampCenter, zClamp);
        cRing.rotation.y = Math.PI * 0.5;
        animGroup.add(cRing);
        cRingGeo.dispose();

        const linerGeo = new THREE.TorusGeometry(L.rClamp - 0.0045 * S, 0.0032 * S, 6, segMed);
        const liner = makeMesh('horn_clamp_rubber_liner', linerGeo, matIron);
        liner.position.set(0, yClampCenter, zClamp);
        liner.rotation.y = Math.PI * 0.5;
        animGroup.add(liner);
        linerGeo.dispose();

        const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.014 * S, 0.040 * S, 0.004 * S, 2, 2.2));
        const foot = makeMesh('horn_clamp_foot', footGeo, matBrass);
        foot.position.set(0, yClampCenter - L.rClamp - 0.004 * S, zClamp);
        animGroup.add(foot);
        footGeo.dispose();

        const boltGeo = makeLatheProfile([
            [0, -0.028 * S], [0.0052 * S, -0.028 * S], [0.0052 * S, 0.030 * S], [0, 0.030 * S]
        ], 8);
        const bolt = makeMesh('horn_clamp_bolt', boltGeo, matIron);
        bolt.rotation.z = -Math.PI * 0.5;
        bolt.position.set(0, yClampCenter + 0.004 * S, zClamp);
        animGroup.add(bolt);
        boltGeo.dispose();

        const wingBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.014 * S, 0.014 * S, 0.003 * S, 1, 2.2));
        const wingBase = makeMesh('horn_clamp_wingnut_hub', wingBaseGeo, matBrass);
        wingBase.position.set(0.028 * S, yClampCenter + 0.004 * S, zClamp);
        animGroup.add(wingBase);
        wingBaseGeo.dispose();

        const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.018 * S, 0.010 * S, 0.003 * S, 1, 2.4));
        for (const [idx, sgn] of [-1, 1].entries()) {
            const ear = makeMesh(`horn_clamp_wingnut_ear_${idx + 1}`, earGeo, matBrass);
            ear.position.set(0.031 * S, yClampCenter + 0.004 * S + sgn * 0.013 * S, zClamp);
            ear.rotation.z = -sgn * 0.28;
            animGroup.add(ear);
        }
        earGeo.dispose();
    }

    // 6. Optional Structure B: Harmonic double mini-trumpet bell (+X/+Y asymmetric)
    if (hasDoubleBell) {
        const miniX = 0.058 * S;
        const miniY = L.yCenter + 0.056 * S;
        const miniZStart = L.zReedFront + L.trumpetLen * 0.14;
        const miniLen = L.trumpetLen * 0.62;

        const bypassPts = [
            [L.rReed * 0.55, L.yCenter + L.rReed * 0.35, L.zFerruleFront + L.reedLen * 0.65],
            [miniX * 0.65, L.yCenter + 0.038 * S, L.zReedFront + 0.008 * S],
            [miniX, miniY, miniZStart + 0.014 * S]
        ];
        const bypassGeo = makeTaperedTube(bypassPts, [0.012 * S, 0.011 * S, 0.013 * S], 12, 10);
        animGroup.add(markNamedPart(makeMesh('horn_mini_bypass_pipe', bypassGeo, matBrass)));
        bypassGeo.dispose();

        const miniBellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.010 * S],
            [0.014 * S, -0.010 * S],
            [0.018 * S, miniLen * 0.38],
            [L.rMiniBell * 0.62, miniLen * 0.74],
            [L.rMiniBell * 1.02, miniLen * 0.96],
            [L.rMiniBell * 0.92, miniLen],
            [L.rMiniBell * 0.80, miniLen * 0.92],
            [0.012 * S, miniLen * 0.44],
            [0, miniLen * 0.40]
        ], segMed));
        const miniBell = markNamedPart(makeMesh('horn_mini_bell', miniBellGeo, matBrass));
        miniBell.rotation.x = Math.PI * 0.5;
        miniBell.position.set(miniX, miniY, miniZStart);
        animGroup.add(miniBell);
        miniBellGeo.dispose();

        const miniBandGeo = makeLatheProfile([
            [0.015 * S, miniLen * 0.14], [0.022 * S, miniLen * 0.16],
            [0.022 * S, miniLen * 0.34], [0.015 * S, miniLen * 0.36]
        ], segMed);
        const miniBand = makeMesh('horn_mini_enamel_band', miniBandGeo, matEnamel);
        miniBand.rotation.x = Math.PI * 0.5;
        miniBand.position.set(miniX, miniY, miniZStart);
        animGroup.add(miniBand);
        miniBandGeo.dispose();

        const miniThroatGeo = makeLatheProfile([
            [0, miniLen * 0.42], [L.rMiniBell * 0.72, miniLen * 0.88],
            [L.rMiniBell * 0.64, miniLen * 0.88], [0, miniLen * 0.48]
        ], 10);
        const miniThroat = makeMesh('horn_mini_throat', miniThroatGeo, matIron, false);
        miniThroat.rotation.x = Math.PI * 0.5;
        miniThroat.position.set(miniX, miniY, miniZStart);
        animGroup.add(miniThroat);
        miniThroatGeo.dispose();

        makeStrutBetween(
            'horn_mini_brace_strut',
            [L.rReed * 0.70, L.yCenter + L.rReed * 0.50, L.zReedFront + L.trumpetLen * 0.42],
            [miniX, miniY - 0.010 * S, miniZStart + miniLen * 0.34],
            0.0055 * S, matBrass, { embed: 0.012 * S, parent: animGroup }
        );
    }

    // 7. Standard Sockets & Analytical Collider
    addSocket('pickup_center', animGroup, [0, L.yCenter, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('muzzle_fx', animGroup, [0, L.yCenter, L.zBellFront + 0.008 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addAutoCollider(animGroup, { name: 'col_clown_horn_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}