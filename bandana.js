// Asset: bandana | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Head-mounted adventurer bandana with host-envelope clearance, pleated crown, back knot, and skinned ribbon tails.

export const meta = {
    id: 'bandana',
    name: 'Adventurer Bandana',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.34,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'flatten_crown'
    },
    affordances: ['equippable_head', 'cloth_tails'],
    sceneTags: ['bandana', 'headwear', 'wearable', 'adventurer', 'cloth'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_corsair', options: ['crimson_corsair', 'indigo_shinobi', 'emerald_ranger'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.04, min: 0.96, max: 1.18, step: 0.02 },
        tailLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.65, max: 1.45, step: 0.1 },
        hasBrowPlate: { type: 'boolean', group: 'structure', default: true },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Corsair', values: { colorway: 'crimson_corsair', fitClearance: 1.04, tailLength: 1.0, hasBrowPlate: true, foldAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Ranger', values: { colorway: 'emerald_ranger', fitClearance: 0.98, tailLength: 0.75, hasBrowPlate: false, foldAmount: 0.4, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Shinobi', values: { colorway: 'indigo_shinobi', fitClearance: 1.14, tailLength: 1.4, hasBrowPlate: true, foldAmount: 0.2, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Wind', values: { colorway: 'indigo_shinobi', fitClearance: 1.06, tailLength: 1.15, hasBrowPlate: true, foldAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Classic Cloth Wrap', values: { colorway: 'crimson_corsair', fitClearance: 1.02, tailLength: 1.25, hasBrowPlate: false, foldAmount: 0.8, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'corsair_cutlass', 'ranger_leather_quiver', 'adventurer_cape'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, rand, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeLatheProfile, makeTaperedTube, makeRoundedBox, makeSmoothBlob, makeCurvedPatch, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_corsair', 'indigo_shinobi', 'emerald_ranger'], 'crimson_corsair');
    const fitClearance = clamp(options.fitClearance, 0.96, 1.18, 1.04);
    const tailLength = clamp(options.tailLength, 0.65, 1.45, 1.0);
    const hasBrowPlate = options.hasBrowPlate !== undefined ? Boolean(options.hasBrowPlate) : true;
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, tailLength, hasBrowPlate, foldAmount, nightMode, scale: S });

    const PALETTES = {
        crimson_corsair: { cloth: '#C93B4B', trim: '#FFF6E5', liner: '#4B1F27', metal: '#D4A24C', leather: '#5A3A22', glow: '#FF9E2C' },
        indigo_shinobi: { cloth: '#2F4D8C', trim: '#B8C4D0', liner: '#1F2838', metal: '#B8C4D0', leather: '#3A414A', glow: '#00E5FF' },
        emerald_ranger: { cloth: '#3B8C5A', trim: '#E2C285', liner: '#213D2B', metal: '#D4A24C', leather: '#6E4726', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_corsair;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('hat', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        hairVolume: 1.0
    });

    const baseInnerRx = Math.max(0.165, clr.innerRx || 0.178) * S;
    const baseInnerRz = Math.max(0.168, clr.innerRz || 0.184) * S;
    const baseCrownY = Math.max(0.085, clr.crownClearY || 0.095) * S;
    const bandThick = 0.022 * S;
    const bandH = 0.082 * S;
    const outerRx = baseInnerRx + bandThick;
    const outerRz = baseInnerRz + bandThick;

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        innerRx: baseInnerRx,
        innerRz: baseInnerRz,
        outerRx,
        outerRz,
        zRatio: outerRz / outerRx,
        bandH,
        bandThick,
        bandBotY: -0.026 * S,
        bandTopY: -0.026 * S + bandH,
        browY: 0.015 * S,
        crownPeakY: baseCrownY + 0.048 * S,
        knotY: 0.002 * S,
        knotZ: -(outerRz + 0.014 * S),
        rKnot: 0.036 * S,
        plateW: 0.132 * S,
        plateH: 0.056 * S,
        plateD: 0.011 * S,
        plateZ: outerRz + 0.006 * S,
        rRiv: 0.0055 * S,
        rGem: 0.012 * S,
        rBead: 0.013 * S,
        tailLenL: 0.28 * S * tailLength,
        tailLenR: 0.22 * S * tailLength,
        tailW: 0.042 * S
    });

    const matCloth = makeMat('mat_bandana_cloth', 'primary_surface', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTrim = makeMat('mat_bandana_trim', 'cloth_accent', {
        color: pal.trim, roughness: 0.76, metalness: 0.03, microKind: 'cloth'
    });
    const matLiner = makeMat('mat_bandana_liner', 'secondary_trim', {
        color: pal.liner, roughness: 0.88, metalness: 0.02, microKind: 'cloth'
    });
    const matMetal = makeMat('mat_bandana_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLeather = makeMat('mat_bandana_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matGlow = makeMat('mat_bandana_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.10,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matDecal = makeCanvasDecal('mat_bandana_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.trim;
        ctx.fillStyle = pal.trim;
        ctx.lineWidth = Math.max(3, h * 0.055);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        ctx.beginPath();
        ctx.moveTo(w * 0.08, h * 0.22);
        ctx.lineTo(w * 0.92, h * 0.22);
        ctx.moveTo(w * 0.08, h * 0.78);
        ctx.lineTo(w * 0.92, h * 0.78);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.50);
        ctx.lineTo(w * 0.30, h * 0.34);
        ctx.lineTo(w * 0.42, h * 0.50);
        ctx.lineTo(w * 0.30, h * 0.66);
        ctx.closePath();
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(w * 0.58, h * 0.50);
        ctx.lineTo(w * 0.70, h * 0.34);
        ctx.lineTo(w * 0.82, h * 0.50);
        ctx.lineTo(w * 0.70, h * 0.66);
        ctx.closePath();
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.50, h * 0.16, 0, Math.PI * 2);
        ctx.stroke();
    }, { width: 256, height: 128, roughness: 0.46, metalness: 0.14, transparent: true, alphaTest: 0.2 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_corsair;
        if (matByName.mat_bandana_cloth) matByName.mat_bandana_cloth.color.set(p.cloth);
        if (matByName.mat_bandana_trim) matByName.mat_bandana_trim.color.set(p.trim);
        if (matByName.mat_bandana_liner) matByName.mat_bandana_liner.color.set(p.liner);
        if (matByName.mat_bandana_metal) matByName.mat_bandana_metal.color.set(p.metal);
        if (matByName.mat_bandana_leather) matByName.mat_bandana_leather.color.set(p.leather);
        if (matByName.mat_bandana_glow) {
            matByName.mat_bandana_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_bandana_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_bandana_glow, p.glow, 1.35);
        }
    });

    // Primary: Folded watertight brow band
    const bandProfile = [
        [L.innerRx, L.bandBotY + 0.008 * S],
        [L.innerRx + 0.004 * S, L.bandBotY],
        [L.outerRx - 0.004 * S, L.bandBotY],
        [L.outerRx + 0.002 * S, L.bandBotY + 0.014 * S],
        [L.outerRx + 0.004 * S, L.browY],
        [L.outerRx + 0.001 * S, L.bandTopY - 0.012 * S],
        [L.outerRx - 0.005 * S, L.bandTopY],
        [L.innerRx + 0.004 * S, L.bandTopY],
        [L.innerRx, L.bandTopY - 0.010 * S],
        [L.innerRx, L.bandBotY + 0.008 * S]
    ];
    const browBand = markNamedPart(makeMesh(
        'bandana_brow_band',
        makeLatheProfile(bandProfile, 24, [1, 1, L.zRatio], 42),
        matCloth
    ));
    animGroup.add(browBand);

    // Recessed inner sweatband liner
    const linerProfile = [
        [L.innerRx - 0.004 * S, L.bandBotY + 0.014 * S],
        [L.innerRx + 0.003 * S, L.bandBotY + 0.012 * S],
        [L.innerRx + 0.003 * S, L.bandTopY - 0.014 * S],
        [L.innerRx - 0.004 * S, L.bandTopY - 0.016 * S],
        [L.innerRx - 0.004 * S, L.bandBotY + 0.014 * S]
    ];
    const innerLiner = makeMesh(
        'bandana_inner_liner',
        makeLatheProfile(linerProfile, 20, [1, 1, L.zRatio], 40),
        matLiner
    );
    animGroup.add(innerLiner);

    // Primary: Gathered double-walled watertight crown dome
    const rCrownOut = L.outerRx - 0.007 * S;
    const rCrownIn = L.innerRx + 0.003 * S;
    const yCrownBase = L.bandTopY - 0.014 * S;
    const yCrownMid = (yCrownBase + L.crownPeakY) * 0.52;
    const crownProfile = [
        [0, L.crownPeakY - 0.015 * S],
        [rCrownIn * 0.45, L.crownPeakY - 0.020 * S],
        [rCrownIn * 0.84, yCrownMid - 0.008 * S],
        [rCrownIn, yCrownBase],
        [rCrownOut, yCrownBase],
        [rCrownOut * 0.90, yCrownMid + 0.006 * S],
        [rCrownOut * 0.54, L.crownPeakY - 0.004 * S],
        [0, L.crownPeakY]
    ];
    const crownCap = markNamedPart(makeMesh(
        'bandana_crown_cap',
        makeLatheProfile(crownProfile, 22, [1, 1, L.zRatio * 1.01], 45),
        matCloth
    ));
    animGroup.add(crownCap);

    // Secondary: Upper rolled fold ridge & lower contrasting stitched hem
    const makeRingPts = (rx, rz, yBase, waveAmp, count) => {
        const pts = [];
        for (let i = 0; i < count; i++) {
            const a = (i / count) * Math.PI * 2;
            const yWave = Math.sin(a * 3) * waveAmp;
            pts.push([Math.sin(a) * rx, yBase + yWave, Math.cos(a) * rz]);
        }
        return pts;
    };
    const upperFold = makeMesh(
        'bandana_fold_upper_ridge',
        makeTaperedTube(
            makeRingPts(L.outerRx + 0.002 * S, L.outerRz + 0.002 * S, L.bandTopY - 0.005 * S, 0.0025 * S, 24),
            0.010 * S,
            24,
            8,
            { closed: true, profile: 'd_trim', aspect: 0.72 }
        ),
        matCloth
    );
    const lowerHem = markNamedPart(makeMesh(
        'bandana_fold_lower_hem',
        makeTaperedTube(
            makeRingPts(L.outerRx + 0.003 * S, L.outerRz + 0.003 * S, L.bandBotY + 0.006 * S, 0.002 * S, 24),
            0.0085 * S,
            24,
            8,
            { closed: true, profile: 'd_trim', aspect: 0.78 }
        ),
        matTrim
    ));
    animGroup.add(upperFold, lowerHem);

    // Secondary: 3 sculpted top-down cloth gather pleats sweeping forehead -> crown -> nape knot
    const pleatDefs = [
        { name: 'bandana_crown_pleat_l', xOff: -0.052 * S, peakBoost: -0.005 * S },
        { name: 'bandana_crown_pleat_c', xOff: 0, peakBoost: 0.004 * S },
        { name: 'bandana_crown_pleat_r', xOff: 0.052 * S, peakBoost: -0.005 * S }
    ];
    for (const pf of pleatDefs) {
        const pts = [
            [pf.xOff * 0.85, L.bandTopY - 0.006 * S, L.outerRz * 0.84],
            [pf.xOff, L.crownPeakY - 0.006 * S + pf.peakBoost, L.outerRz * 0.25],
            [pf.xOff * 0.75, L.crownPeakY - 0.004 * S + pf.peakBoost, -L.outerRz * 0.32],
            [pf.xOff * 0.28, L.bandTopY - 0.008 * S, -L.outerRz * 0.88],
            [pf.xOff * 0.14, L.knotY + 0.010 * S, L.knotZ + 0.014 * S]
        ];
        animGroup.add(makeMesh(
            pf.name,
            makeTaperedTube(pts, [0.007 * S, 0.011 * S, 0.012 * S, 0.010 * S, 0.008 * S], 14, 7, { profile: 'd_trim', aspect: 0.62 }),
            matCloth
        ));
    }

    // Secondary: Side temple fold gussets + asymmetric left temple stitch pin & charm
    for (const [idx, sgn] of [-1, 1].entries()) {
        const sideTag = idx === 0 ? 'r' : 'l';
        const tuck = makeMesh(
            `bandana_side_tuck_${sideTag}`,
            makeRoundedBox(0.016 * S, 0.052 * S, 0.068 * S, 0.006 * S, 2, 2.5),
            matCloth
        );
        tuck.position.set(sgn * (L.outerRx - 0.002 * S), L.browY + 0.002 * S, -0.018 * S);
        tuck.rotation.z = sgn * 0.12;
        animGroup.add(tuck);
    }

    const templePin = markNamedPart(makeMesh(
        'bandana_temple_pin_l',
        makeRoundedBox(0.010 * S, 0.014 * S, 0.044 * S, 0.003 * S, 2, 2.4),
        matMetal
    ));
    templePin.position.set(L.outerRx + 0.004 * S, L.browY + 0.008 * S, 0.022 * S);
    templePin.rotation.x = 0.22;
    const templeCharm = makeMesh(
        'bandana_temple_charm_l',
        makeLatheProfile([
            [0, -0.010 * S],
            [0.008 * S, -0.005 * S],
            [0.009 * S, 0.004 * S],
            [0, 0.010 * S]
        ], 10),
        matMetal
    );
    templeCharm.position.set(L.outerRx + 0.009 * S, L.browY - 0.010 * S, 0.036 * S);
    templeCharm.rotation.z = 0.18 + (rand() - 0.5) * 0.06;
    animGroup.add(templePin, templeCharm);

    // Secondary: Back-3/4 hero tie knot assembly at nape (-Z)
    const knotCore = markNamedPart(makeMesh(
        'bandana_knot_core',
        makeSmoothBlob(L.rKnot, { wSeg: 14, hSeg: 10, amp: 0.08, freq: 3.0, scaleX: 1.24, scaleY: 0.90, scaleZ: 0.94, seed: 11 }),
        matCloth
    ));
    knotCore.position.set(0, L.knotY, L.knotZ);
    animGroup.add(knotCore);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const sideTag = idx === 0 ? 'r' : 'l';
        const wrapPts = [
            [sgn * 0.072 * S, L.knotY + 0.016 * S, -L.outerRz * 0.88],
            [sgn * 0.044 * S, L.knotY + 0.008 * S, L.knotZ + 0.008 * S],
            [sgn * 0.014 * S, L.knotY - 0.006 * S, L.knotZ - 0.016 * S]
        ];
        animGroup.add(makeMesh(
            `bandana_knot_wrap_${sideTag}`,
            makeTaperedTube(wrapPts, [0.014 * S, 0.016 * S, 0.013 * S], 10, 7, { profile: 'ribbon', aspect: 0.55 }),
            matTrim
        ));
    }

    const cinchPts = [];
    for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        cinchPts.push([
            Math.cos(a) * L.rKnot * 0.62,
            L.knotY + Math.sin(a) * L.rKnot * 0.92,
            L.knotZ - 0.004 * S + Math.cos(a) * 0.006 * S
        ]);
    }
    const knotCinch = makeMesh(
        'bandana_knot_leather_cinch',
        makeTaperedTube(cinchPts, 0.0065 * S, 14, 7, { closed: true, profile: 'strap', aspect: 0.7 }),
        matLeather
    );
    const knotBead = markNamedPart(makeMesh(
        'bandana_knot_clasp_bead',
        makeLatheProfile([
            [0, -0.012 * S],
            [L.rBead, -0.007 * S],
            [L.rBead * 1.08, 0],
            [L.rBead, 0.007 * S],
            [0, 0.012 * S]
        ], 12),
        matMetal
    ));
    knotBead.position.set(0, L.knotY, L.knotZ - L.rKnot * 0.88);
    knotBead.rotation.x = Math.PI * 0.5;
    animGroup.add(knotCinch, knotBead);

    // Articulated Skinned Ribbon Tails (Zeroed Rest Pose on tassel_pivot; foldAmount sunk into offset group)
    const tasselPivot = markNamedPart(mountPivotAtLocal('tassel_pivot', animGroup, [0, L.knotY, L.knotZ - 0.008 * S], {
        role: 'cloth_chain',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-20, 55], z: [-25, 25] }
    }));
    const tasselFoldOffset = makeOffsetGroup(tasselPivot, 'tassel_fold_offset', {
        rot: [foldAmount * 0.52, 0, 0],
        pos: [0, 0, 0]
    });

    const tailLPts = [
        [0.010 * S, 0.004 * S, 0.014 * S],
        [0.036 * S, -0.032 * S, -0.038 * S * tailLength],
        [0.068 * S, -0.088 * S * tailLength, -0.095 * S * tailLength],
        [0.092 * S, -0.155 * S * tailLength, -0.135 * S * tailLength],
        [0.104 * S, -L.tailLenL * 0.78, -L.tailLenL * 0.62]
    ];
    const tailL = makeSkinnedTube(
        'bandana_tail_l',
        tailLPts,
        [0.016 * S, 0.024 * S, L.tailW * 0.62, L.tailW * 0.74, L.tailW * 0.44],
        matCloth,
        {
            boneCount: 3,
            bonePrefix: 'tassel_l',
            parent: tasselFoldOffset,
            pinRoot: true,
            tubularSeg: 14,
            radialSeg: 8,
            profile: 'ribbon',
            aspect: 0.28,
            normalHint: [0, 1, 0]
        }
    );

    const tailRPts = [
        [-0.010 * S, 0.002 * S, 0.014 * S],
        [-0.032 * S, -0.026 * S, -0.032 * S * tailLength],
        [-0.056 * S, -0.072 * S * tailLength, -0.082 * S * tailLength],
        [-0.072 * S, -0.128 * S * tailLength, -0.112 * S * tailLength],
        [-0.080 * S, -L.tailLenR * 0.76, -L.tailLenR * 0.58]
    ];
    const tailR = makeSkinnedTube(
        'bandana_tail_r',
        tailRPts,
        [0.015 * S, 0.022 * S, L.tailW * 0.56, L.tailW * 0.66, L.tailW * 0.38],
        matTrim,
        {
            boneCount: 3,
            bonePrefix: 'tassel_r',
            parent: tasselFoldOffset,
            pinRoot: true,
            tubularSeg: 12,
            radialSeg: 8,
            profile: 'ribbon',
            aspect: 0.28,
            normalHint: [0, 1, 0]
        }
    );

    const makeTipBeadGeo = () => makeLatheProfile([
        [0, -0.011 * S],
        [0.009 * S, -0.006 * S],
        [0.010 * S, 0.004 * S],
        [0, 0.011 * S]
    ], 10);
    const tipBeadL = makeMesh('bandana_tail_tip_l', makeTipBeadGeo(), matMetal);
    tipBeadL.position.set(tailL.tipLocalPos[0], tailL.tipLocalPos[1], tailL.tipLocalPos[2]);
    tailL.tipBone.add(tipBeadL);

    const tipBeadR = makeMesh('bandana_tail_tip_r', makeTipBeadGeo(), matMetal);
    tipBeadR.position.set(tailR.tipLocalPos[0], tailR.tipLocalPos[1], tailR.tipLocalPos[2]);
    tailR.tipBone.add(tipBeadR);

    // Structure Knob: Metal Brow Emblem Plate vs Woven Cloth Patch
    if (hasBrowPlate) {
        const browPlate = markNamedPart(makeMesh(
            'bandana_brow_plate',
            makeCurvedPatch(L.plateW, L.plateH, L.plateD, 0.22, 0.05, { segX: 12, segY: 6, oval: 0.14 }),
            matMetal
        ));
        browPlate.position.set(0, L.browY, L.plateZ);
        animGroup.add(browPlate);

        const trimTop = makeMesh(
            'bandana_brow_trim_top',
            makeCurvedPatch(L.plateW * 0.94, 0.008 * S, 0.008 * S, 0.22, 0.02, { segX: 10, segY: 2 }),
            matLeather
        );
        trimTop.position.set(0, L.browY + L.plateH * 0.44, L.plateZ + 0.003 * S);

        const trimBot = makeMesh(
            'bandana_brow_trim_bot',
            makeCurvedPatch(L.plateW * 0.94, 0.008 * S, 0.008 * S, 0.22, 0.02, { segX: 10, segY: 2 }),
            matLeather
        );
        trimBot.position.set(0, L.browY - L.plateH * 0.44, L.plateZ + 0.003 * S);
        animGroup.add(trimTop, trimBot);

        const rivetGeo = makeLatheProfile([
            [0, -0.004 * S],
            [L.rRiv, -0.003 * S],
            [L.rRiv * 0.92, 0.002 * S],
            [0, 0.005 * S]
        ], 8);
        const rivetCoords = [
            [-L.plateW * 0.40, L.browY + L.plateH * 0.28],
            [L.plateW * 0.40, L.browY + L.plateH * 0.28],
            [-L.plateW * 0.40, L.browY - L.plateH * 0.28],
            [L.plateW * 0.40, L.browY - L.plateH * 0.28]
        ];
        for (const [idx, [rx, ry]] of rivetCoords.entries()) {
            const riv = makeMesh(`bandana_brow_rivet_${idx + 1}`, rivetGeo, matMetal);
            riv.position.set(rx, ry, L.plateZ + 0.003 * S);
            riv.rotation.x = Math.PI * 0.5;
            animGroup.add(riv);
        }

        const gemBezel = makeMesh(
            'bandana_brow_gem_bezel',
            makeLatheProfile([
                [0, -0.004 * S],
                [L.rGem * 1.28, -0.004 * S],
                [L.rGem * 1.18, 0.005 * S],
                [0, 0.005 * S]
            ], 12),
            matMetal
        );
        gemBezel.position.set(0, L.browY, L.plateZ + 0.006 * S);
        gemBezel.rotation.x = Math.PI * 0.5;
        animGroup.add(gemBezel);

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.browY, L.plateZ + 0.011 * S], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-360, 360] }
        }));
        const browGem = makeMesh(
            'bandana_brow_gem',
            makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)),
            matGlow,
            false
        );
        browGem.scale.set(1.0, 1.0, 0.58);
        corePivot.add(browGem);

        mountSurfaceDecal(
            'bandana_brow_decal',
            browPlate,
            matDecal,
            [L.plateW * 0.72, L.plateH * 0.62],
            { face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup }
        );
    } else {
        const clothPatch = markNamedPart(makeMesh(
            'bandana_front_patch',
            makeCurvedPatch(L.plateW * 0.88, L.plateH * 0.86, 0.008 * S, 0.22, 0.05, { segX: 10, segY: 5, oval: 0.24 }),
            matTrim
        ));
        clothPatch.position.set(0, L.browY, L.plateZ - 0.001 * S);
        animGroup.add(clothPatch);

        for (const [idx, sgn] of [-1, 1].entries()) {
            const sideTag = idx === 0 ? 'r' : 'l';
            const stitch = makeMesh(
                `bandana_front_stitch_${sideTag}`,
                makeRoundedBox(0.012 * S, 0.022 * S, 0.008 * S, 0.003 * S, 2, 2.4),
                matLeather
            );
            stitch.position.set(sgn * L.plateW * 0.42, L.browY, L.plateZ - 0.004 * S);
            stitch.rotation.y = sgn * 0.24;
            animGroup.add(stitch);
        }

        mountSurfaceDecal(
            'bandana_front_decal',
            clothPatch,
            matDecal,
            [L.plateW * 0.68, L.plateH * 0.58],
            { face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup }
        );
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'hat',
        hairOcclusion: 'flatten_crown'
    });

    addCollider({
        name: 'col_bandana_crown',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.bandBotY + L.crownPeakY) * 0.5, 0],
        halfExtents: [L.outerRx + 0.012 * S, (L.crownPeakY - L.bandBotY) * 0.5 + 0.006 * S, L.outerRz + 0.018 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_bandana_tails',
        type: 'box',
        parentNode: tasselPivot,
        center: [0.01 * S, -L.tailLenL * 0.36, -L.tailLenL * 0.30],
        halfExtents: [0.11 * S, L.tailLenL * 0.42, L.tailLenL * 0.34],
        layer: 'equipment'
    });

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