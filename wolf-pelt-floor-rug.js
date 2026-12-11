// Asset: wolf_pelt_floor_rug | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'wolf_pelt_floor_rug',
    name: 'Wolf Pelt Floor Rug',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['floor_rug', 'hearth_decor', 'surface_placement'],
    sceneTags: ['rug', 'wolf', 'pelt', 'fur', 'nordic', 'lodge', 'interior', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'timber_gray', options: ['timber_gray', 'arctic_white', 'dire_obsidian', 'autumn_red'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lengthSpan: { type: 'number', group: 'proportion', default: 1.95, min: 1.60, max: 2.30, step: 0.10 },
        hasMountedHead: { type: 'boolean', group: 'structure', default: true },
        trimStyle: { type: 'select', group: 'structure', default: 'nordic_studded', options: ['nordic_studded', 'scalloped_felt', 'raw_hide'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Timber Wolf Hearth Rug', values: { colorway: 'timber_gray', accentColor: '', lengthSpan: 1.95, hasMountedHead: true, trimStyle: 'nordic_studded', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Arctic Pelt', values: { colorway: 'arctic_white', accentColor: '', lengthSpan: 1.60, hasMountedHead: false, trimStyle: 'scalloped_felt', nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Dire Wolf Rug', values: { colorway: 'dire_obsidian', accentColor: '', lengthSpan: 2.30, hasMountedHead: true, trimStyle: 'nordic_studded', nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Hearthlight Ember Rug', values: { colorway: 'timber_gray', accentColor: '#FF9E2C', lengthSpan: 2.05, hasMountedHead: true, trimStyle: 'nordic_studded', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Red Wolf Rawhide Rug', values: { colorway: 'autumn_red', accentColor: '#00E5FF', lengthSpan: 1.85, hasMountedHead: false, trimStyle: 'raw_hide', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['hearthside_stone_fireplace', 'nordic_carved_armchair', 'antler_iron_chandelier', 'timber_lodge_coffee_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeSmoothBlob, makeCreatureHeadLoft, evalCreatureHeadPoint,
        buildStylizedEye, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['timber_gray', 'arctic_white', 'dire_obsidian', 'autumn_red'], 'timber_gray');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lengthSpan = clamp(options.lengthSpan, 1.60, 2.30, 1.95);
    const hasMountedHead = options.hasMountedHead !== undefined ? Boolean(options.hasMountedHead) : true;
    const trimStyle = pick(options.trimStyle, ['nordic_studded', 'scalloped_felt', 'raw_hide'], 'nordic_studded');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, lengthSpan, hasMountedHead, trimStyle, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        timber_gray: {
            furMain: '#7B7E84', furSpine: '#464A52', furBelly: '#D6CFC4',
            felt: '#7D2832', leather: '#5A3A22', metal: '#D4A24C',
            claw: '#2B2826', nose: '#1E2024', innerEar: '#B5897E',
            iris: '#E59A28', glow: '#FF9E2C'
        },
        arctic_white: {
            furMain: '#E4E8EE', furSpine: '#B8C2CE', furBelly: '#F7F9FC',
            felt: '#2D4F7C', leather: '#6C5646', metal: '#B8C4D0',
            claw: '#3B3F46', nose: '#242830', innerEar: '#C9A8A2',
            iris: '#3EC6FF', glow: '#00E5FF'
        },
        dire_obsidian: {
            furMain: '#383B42', furSpine: '#202228', furBelly: '#6F727A',
            felt: '#8E2A2A', leather: '#3A281E', metal: '#C89B4B',
            claw: '#18181A', nose: '#14161A', innerEar: '#6E5552',
            iris: '#FF5A2C', glow: '#FF6B2C'
        },
        autumn_red: {
            furMain: '#A65E38', furSpine: '#6C361E', furBelly: '#E2CEB5',
            felt: '#365840', leather: '#583820', metal: '#D4A24C',
            claw: '#2A221E', nose: '#1F1C1A', innerEar: '#C99684',
            iris: '#D9A02E', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.timber_gray;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rugW = lengthSpan * 0.67;
    const L = strictLayout({
        S,
        rugL: lengthSpan * S,
        rugW: rugW * S,
        halfL: lengthSpan * 0.5 * S,
        halfW: rugW * 0.5 * S,
        backingH: 0.012 * S,
        furH: 0.024 * S,
        peltTopY: 0.036 * S,
        pawFrontX: rugW * 0.45 * S,
        pawFrontZ: lengthSpan * 0.34 * S,
        pawBackX: rugW * 0.43 * S,
        pawBackZ: lengthSpan * 0.35 * S,
        tailStartZ: -lengthSpan * 0.38 * S,
        tailLen: lengthSpan * 0.28 * S,
        headZ: lengthSpan * 0.37 * S,
        headY: 0.072 * S,
        headLen: 0.32 * S,
        craniumW: 0.21 * S,
        craniumH: 0.17 * S,
        snoutW: 0.105 * S,
        snoutH: 0.092 * S,
        smoothness: roleProfile.smoothness || 2.35
    });

    const matFurMain = makeMat('mat_wolf_fur_main', 'primary_surface', {
        color: pal.furMain, roughness: 0.90, metalness: 0.01,
        microKind: 'cloth_fold', normalScale: 0.85, aoMode: 'warm'
    });
    const matFurSpine = makeMat('mat_wolf_fur_spine', 'secondary_trim', {
        color: pal.furSpine, roughness: 0.92, metalness: 0.01,
        microKind: 'cloth_fold', normalScale: 0.90, aoMode: 'warm'
    });
    const matFurBelly = makeMat('mat_wolf_fur_belly', 'cloth_accent', {
        color: pal.furBelly, roughness: 0.88, metalness: 0.01,
        microKind: 'cloth_fold', normalScale: 0.70, aoMode: 'warm'
    });
    const matFelt = makeMat('mat_rug_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.86, metalness: 0.02,
        microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matLeather = makeMat('mat_rug_leather', 'wood_natural', {
        color: pal.leather, roughness: 0.74, metalness: 0.03,
        microKind: 'leather', aoMode: 'warm'
    });
    const matMetal = makeMat('mat_rug_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matClaw = makeMat('mat_wolf_claw', 'secondary_trim', {
        color: pal.claw, roughness: 0.28, metalness: 0.06, microKind: 'horn_bone'
    });
    const matNose = makeMat('mat_wolf_nose', 'organic_skin', {
        color: pal.nose, roughness: 0.14, metalness: 0.06, clearcoat: 0.55, clearcoatRoughness: 0.18
    });
    const matInnerEar = makeMat('mat_wolf_inner_ear', 'organic_skin', {
        color: pal.innerEar, roughness: 0.68, metalness: 0.02
    });
    const matFang = makeMat('mat_wolf_fang', 'secondary_trim', {
        color: '#F5EFE2', roughness: 0.20, metalness: 0.04
    });
    const matEmberGlow = makeMat('mat_wolf_ember_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const runeDecalMat = makeCanvasDecal('mat_rug_rune_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx2d.fillStyle = pal.leather;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = w * 0.032;
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * rOuter * 0.22, cy + Math.sin(a) * rOuter * 0.22);
            ctx2d.lineTo(cx + Math.cos(a) * rOuter * 0.76, cy + Math.sin(a) * rOuter * 0.76);
            ctx2d.stroke();
        }
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - rOuter * 0.62);
        ctx2d.lineTo(cx + rOuter * 0.36, cy);
        ctx2d.lineTo(cx, cy + rOuter * 0.62);
        ctx2d.lineTo(cx - rOuter * 0.36, cy);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter * 0.16, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.36, metalness: 0.25,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.65 : 0.04,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.04,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.timber_gray;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wolf_fur_main) matByName.mat_wolf_fur_main.color.set(p.furMain);
        if (matByName.mat_wolf_fur_spine) matByName.mat_wolf_fur_spine.color.set(p.furSpine);
        if (matByName.mat_wolf_fur_belly) matByName.mat_wolf_fur_belly.color.set(p.furBelly);
        if (matByName.mat_rug_felt) matByName.mat_rug_felt.color.set(p.felt);
        if (matByName.mat_rug_leather) matByName.mat_rug_leather.color.set(p.leather);
        if (matByName.mat_rug_metal) matByName.mat_rug_metal.color.set(p.metal);
        if (matByName.mat_wolf_claw) matByName.mat_wolf_claw.color.set(p.claw);
        if (matByName.mat_wolf_nose) matByName.mat_wolf_nose.color.set(p.nose);
        if (matByName.mat_wolf_inner_ear) matByName.mat_wolf_inner_ear.color.set(p.innerEar);
        if (matByName.mat_wolf_ember_glow) {
            matByName.mat_wolf_ember_glow.color.set(g);
            setDayEmissive(matByName.mat_wolf_ember_glow, g, 0.10);
            setNightEmissive(matByName.mat_wolf_ember_glow, g, 1.45);
        }
        if (matByName.mat_rug_rune_decal) {
            setDayEmissive(matByName.mat_rug_rune_decal, g, 0.04);
            setNightEmissive(matByName.mat_rug_rune_decal, g, 0.65);
        }
    });

    const buildPeltContour = (padX, padZ) => {
        const hw = L.halfW + padX;
        const hl = L.halfL + padZ;
        return [
            [0, hl * 0.84],
            [hw * 0.24, hl * 0.78],
            [hw * 0.44, hl * 0.62],
            [hw * 0.78, hl * 0.76],
            [hw * 0.96, hl * 0.66],
            [hw * 0.88, hl * 0.48],
            [hw * 0.66, hl * 0.34],
            [hw * 0.56, hl * 0.04],
            [hw * 0.64, -hl * 0.30],
            [hw * 0.86, -hl * 0.48],
            [hw * 0.92, -hl * 0.68],
            [hw * 0.72, -hl * 0.78],
            [hw * 0.42, -hl * 0.64],
            [hw * 0.22, -hl * 0.82],
            [0, -hl * 0.88],
            [-hw * 0.22, -hl * 0.82],
            [-hw * 0.42, -hl * 0.64],
            [-hw * 0.72, -hl * 0.78],
            [-hw * 0.92, -hl * 0.68],
            [-hw * 0.86, -hl * 0.48],
            [-hw * 0.64, -hl * 0.30],
            [-hw * 0.56, hl * 0.04],
            [-hw * 0.66, hl * 0.34],
            [-hw * 0.88, hl * 0.48],
            [-hw * 0.96, hl * 0.66],
            [-hw * 0.78, hl * 0.76],
            [-hw * 0.44, hl * 0.62],
            [-hw * 0.24, hl * 0.78]
        ];
    };

    const backingPad = trimStyle === 'raw_hide' ? 0.014 * S : 0.036 * S;
    const backingMat = trimStyle === 'raw_hide' ? matLeather : matFelt;
    const backingGeo = makeBeveledExtrude(buildPeltContour(backingPad, backingPad), L.backingH, 0.004 * S, {
        axis: 'y', cornerRadius: 0.04 * S, cornerSegments: 2, bevelSegments: 2, smoothBevel: true
    });
    const backingMesh = markNamedPart(makeMesh('pelt_felt_backing', backingGeo, backingMat));
    backingMesh.position.set(0, L.backingH * 0.5, 0);
    animGroup.add(backingMesh);

    const furBodyGeo = makeBeveledExtrude(buildPeltContour(0, 0), L.furH, 0.011 * S, {
        axis: 'y', cornerRadius: 0.05 * S, cornerSegments: 3, bevelSegments: 3, smoothBevel: true
    });
    const furBodyMesh = markNamedPart(makeMesh('pelt_fur_body', furBodyGeo, matFurMain));
    furBodyMesh.position.set(0, L.backingH + L.furH * 0.5 - 0.004 * S, 0);
    animGroup.add(furBodyMesh);

    const spinePath = [
        [0, L.peltTopY - 0.010 * S, L.halfL * 0.66],
        [0, L.peltTopY - 0.004 * S, L.halfL * 0.34],
        [0, L.peltTopY - 0.006 * S, 0],
        [0, L.peltTopY - 0.005 * S, -L.halfL * 0.36],
        [0, L.peltTopY - 0.011 * S, -L.halfL * 0.74]
    ];
    const spineStations = [
        { t: 0.0, profile: 'd_trim', scaleX: 0.036 * S, scaleY: L.halfW * 0.34 },
        { t: 0.25, profile: 'd_trim', scaleX: 0.046 * S, scaleY: L.halfW * 0.44 },
        { t: 0.55, profile: 'd_trim', scaleX: 0.038 * S, scaleY: L.halfW * 0.36 },
        { t: 0.82, profile: 'd_trim', scaleX: 0.034 * S, scaleY: L.halfW * 0.38 },
        { t: 1.0, profile: 'd_trim', scaleX: 0.022 * S, scaleY: L.halfW * 0.22 }
    ];
    const spineGeo = makeLoftSurface(spinePath, spineStations, {
        tubularSeg: 14, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothCapNormals: true
    });
    const spineMesh = markNamedPart(makeMesh('pelt_dorsal_stripe', spineGeo, matFurSpine));
    animGroup.add(spineMesh);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const shoulderRuff = markNamedPart(makeMesh(
            `pelt_shoulder_ruff_${tag}`,
            makeSmoothBlob(0.11 * S, { wSeg: 12, hSeg: 8, amp: 0.14, freq: 2.8, scaleX: 1.45, scaleY: 0.32, scaleZ: 1.85, seed: sgn > 0 ? 11 : 17 }),
            matFurBelly
        ));
        shoulderRuff.position.set(sgn * L.halfW * 0.34, L.peltTopY - 0.006 * S, L.halfL * 0.40);
        shoulderRuff.rotation.set(0, sgn * 0.32 + (rand() - 0.5) * 0.06, 0);

        const flankTuft = makeMesh(
            `pelt_flank_tuft_${tag}`,
            makeSmoothBlob(0.10 * S, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.5, scaleX: 1.25, scaleY: 0.24, scaleZ: 2.15, seed: sgn > 0 ? 23 : 29 }),
            matFurBelly
        );
        flankTuft.position.set(sgn * L.halfW * 0.40, L.peltTopY - 0.008 * S, -0.02 * S);
        flankTuft.rotation.set(0, (rand() - 0.5) * 0.08, 0);

        const haunchTuft = markNamedPart(makeMesh(
            `pelt_haunch_tuft_${tag}`,
            makeSmoothBlob(0.11 * S, { wSeg: 12, hSeg: 8, amp: 0.14, freq: 2.6, scaleX: 1.40, scaleY: 0.28, scaleZ: 1.65, seed: sgn > 0 ? 31 : 37 }),
            matFurMain
        ));
        haunchTuft.position.set(sgn * L.halfW * 0.34, L.peltTopY - 0.006 * S, -L.halfL * 0.44);
        haunchTuft.rotation.set(0, -sgn * 0.28 + (rand() - 0.5) * 0.06, 0);

        animGroup.add(shoulderRuff, flankTuft, haunchTuft);
    }

    const pawConfigs = [
        { tag: 'fl', x: L.pawFrontX, z: L.pawFrontZ, yaw: 0.68 },
        { tag: 'fr', x: -L.pawFrontX, z: L.pawFrontZ, yaw: -0.68 },
        { tag: 'bl', x: L.pawBackX, z: -L.pawBackZ, yaw: Math.PI - 0.64 },
        { tag: 'br', x: -L.pawBackX, z: -L.pawBackZ, yaw: -Math.PI + 0.64 }
    ];
    const clawGeo = makeTaperedTube(
        [[0, 0, 0], [0, 0.006 * S, 0.022 * S], [0, -0.006 * S, 0.044 * S]],
        [0.011 * S, 0.008 * S, 0.002 * S],
        6, 6, { capEnds: true }
    );
    for (const p of pawConfigs) {
        const pawGrp = makeGroup(`paw_group_${p.tag}`);
        pawGrp.position.set(p.x, L.backingH + 0.012 * S, p.z);
        pawGrp.rotation.y = p.yaw + (rand() - 0.5) * 0.06;
        const pawPad = markNamedPart(makeMesh(
            `wolf_paw_${p.tag}`,
            makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.4, scaleX: 1.25, scaleY: 0.48, scaleZ: 1.45, seed: p.tag.charCodeAt(0) + p.tag.charCodeAt(1) }),
            matFurBelly
        ));
        pawPad.position.set(0, 0.008 * S, 0.012 * S);
        pawGrp.add(pawPad);

        const toeOffsets = [-0.036 * S, 0, 0.036 * S];
        for (const [ti, tx] of toeOffsets.entries()) {
            const tz = ti === 1 ? 0.072 * S : 0.058 * S;
            const claw = makeMesh(`wolf_claw_${p.tag}_${ti + 1}`, clawGeo, matClaw);
            claw.position.set(tx, 0.006 * S, tz);
            claw.rotation.y = tx * 3.5;
            pawGrp.add(claw);
        }
        animGroup.add(pawGrp);
    }
    clawGeo.dispose();

    const tailPts = [
        [0, L.peltTopY - 0.006 * S, L.tailStartZ],
        [0.02 * S, L.peltTopY + 0.006 * S, L.tailStartZ - L.tailLen * 0.34],
        [0.09 * S, L.peltTopY + 0.004 * S, L.tailStartZ - L.tailLen * 0.68],
        [0.19 * S, L.peltTopY - 0.006 * S, L.tailStartZ - L.tailLen * 0.94]
    ];
    const tailGeo = makeTaperedTube(
        tailPts,
        [0.056 * S, 0.088 * S, 0.078 * S, 0.038 * S],
        12, 10, { profile: 'round', aspect: 0.56, normalHint: [0, 1, 0], capEnds: true }
    );
    const tailMesh = markNamedPart(makeMesh('pelt_tail_main', tailGeo, matFurSpine));
    const tailTipPts = [
        [0.16 * S, L.peltTopY - 0.004 * S, L.tailStartZ - L.tailLen * 0.86],
        [0.24 * S, L.peltTopY - 0.010 * S, L.tailStartZ - L.tailLen * 1.08],
        [0.30 * S, L.peltTopY - 0.016 * S, L.tailStartZ - L.tailLen * 1.20]
    ];
    const tailTipGeo = makeTaperedTube(
        tailTipPts,
        [0.048 * S, 0.032 * S, 0.008 * S],
        8, 8, { profile: 'round', aspect: 0.60, normalHint: [0, 1, 0], capEnds: true }
    );
    const tailTipMesh = markNamedPart(makeMesh('pelt_tail_tip', tailTipGeo, matFurBelly));
    animGroup.add(tailMesh, tailTipMesh);

    let headGroup = null;
    if (hasMountedHead) {
        headGroup = makeGroup('wolf_head_assembly');
        headGroup.position.set(0, L.headY, L.headZ);
        headGroup.rotation.set(0.14, 0.05, 0);
        animGroup.add(headGroup);

        const neckRuff = markNamedPart(makeMesh(
            'wolf_neck_ruff',
            makeSmoothBlob(0.135 * S, { wSeg: 12, hSeg: 10, amp: 0.14, freq: 3.0, scaleX: 1.38, scaleY: 0.62, scaleZ: 1.15, seed: 41 }),
            matFurSpine
        ));
        neckRuff.position.set(0, -0.022 * S, -0.055 * S);
        headGroup.add(neckRuff);

        const headSpec = {
            headProfile: 'canine_fox',
            headLen: L.headLen,
            craniumW: L.craniumW,
            craniumH: L.craniumH,
            snoutW: L.snoutW,
            snoutH: L.snoutH,
            snoutDrop: 0.012 * S,
            browRidge: 0.014 * S,
            cheekboneFlare: 0.018 * S
        };
        const skullMesh = markNamedPart(makeMesh('wolf_head_skull', makeCreatureHeadLoft(headSpec), matFurMain));
        headGroup.add(skullMesh);

        const lowerJaw = makeMesh(
            'wolf_lower_jaw',
            makeRoundedBox(L.snoutW * 0.78, L.snoutH * 0.34, L.headLen * 0.44, 0.014 * S, 2, 2.3),
            matFurBelly
        );
        lowerJaw.position.set(0, -L.craniumH * 0.34, L.headLen * 0.38);
        lowerJaw.rotation.x = 0.08;
        headGroup.add(lowerJaw);

        const nosePt = evalCreatureHeadPoint(headSpec, 0.96, 0, -0.004 * S);
        const noseMesh = markNamedPart(makeMesh(
            'wolf_nose',
            makeRoundedBox(0.052 * S, 0.038 * S, 0.040 * S, 0.014 * S, 2, 2.2),
            matNose
        ));
        noseMesh.position.set(nosePt[0], nosePt[1] - 0.004 * S, nosePt[2] + 0.004 * S);
        headGroup.add(noseMesh);

        const fangGeo = makeTaperedTube([[0, 0, 0], [0, -0.024 * S, 0.003 * S]], [0.0065 * S, 0.0018 * S], 5, 6, { capEnds: true });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';

            const earPt = evalCreatureHeadPoint(headSpec, 0.22, sgn * 48, -0.012 * S);
            const earOuterGeo = makeBeveledExtrude(
                [[-0.038 * S, 0], [0.038 * S, 0], [0.022 * S, 0.078 * S], [0, 0.118 * S], [-0.022 * S, 0.078 * S]],
                0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2, smoothBevel: true }
            );
            const earOuter = markNamedPart(makeMesh(`wolf_ear_${tag}`, earOuterGeo, matFurSpine));
            earOuter.position.set(earPt[0], earPt[1], earPt[2]);
            earOuter.rotation.set(-0.22, sgn * 0.28, -sgn * 0.34);

            const earInnerGeo = makeBeveledExtrude(
                [[-0.022 * S, 0.010 * S], [0.022 * S, 0.010 * S], [0.012 * S, 0.068 * S], [0, 0.094 * S], [-0.012 * S, 0.068 * S]],
                0.008 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1, smoothBevel: true }
            );
            const earInner = makeMesh(`wolf_ear_inner_${tag}`, earInnerGeo, matInnerEar);
            earInner.position.set(0, 0, 0.012 * S);
            earOuter.add(earInner);
            headGroup.add(earOuter);

            const cheekPt = evalCreatureHeadPoint(headSpec, 0.28, sgn * 102, -0.008 * S);
            const cheekGeo = makeTaperedTube(
                [[0, 0, 0], [sgn * 0.052 * S, -0.014 * S, -0.024 * S], [sgn * 0.088 * S, -0.024 * S, -0.056 * S]],
                [0.044 * S, 0.034 * S, 0.010 * S],
                8, 7, { capEnds: true }
            );
            const cheekRuff = makeMesh(`wolf_cheek_ruff_${tag}`, cheekGeo, matFurBelly);
            cheekRuff.position.set(cheekPt[0], cheekPt[1], cheekPt[2]);
            headGroup.add(cheekRuff);

            const eyePt = evalCreatureHeadPoint(headSpec, 0.48, sgn * 56, -0.006 * S);
            const eyeRes = buildStylizedEye(`wolf_eye_${tag}`, {
                radius: 0.024 * S, irisColor: pal.iris, pupilShape: 'slit',
                highlightStyle: 'anime_dual', showLash: false, showEyelid: true,
                eyelidColor: pal.furSpine
            });
            eyeRes.group.position.set(eyePt[0], eyePt[1], eyePt[2]);
            eyeRes.group.rotation.set(0.08, sgn * 0.56, 0);
            headGroup.add(eyeRes.group);

            const eyeGlint = makeMesh(`wolf_eye_glint_${tag}`, new THREE.SphereGeometry(0.007 * S, 8, 6), matEmberGlow, false);
            eyeGlint.position.set(0, 0.003 * S, 0.020 * S);
            eyeRes.group.add(eyeGlint);

            const browPt = evalCreatureHeadPoint(headSpec, 0.44, sgn * 38, 0.002 * S);
            const brow = makeMesh(
                `wolf_brow_${tag}`,
                makeRoundedBox(0.046 * S, 0.016 * S, 0.028 * S, 0.006 * S, 1, 2.4),
                matFurSpine
            );
            brow.position.set(browPt[0], browPt[1] + 0.006 * S, browPt[2]);
            brow.rotation.set(0.18, sgn * 0.34, -sgn * 0.22);
            headGroup.add(brow);

            const fang = makeMesh(`wolf_fang_${tag}`, fangGeo, matFang);
            fang.position.set(sgn * L.snoutW * 0.32, -L.snoutH * 0.24, L.headLen * 0.62);
            headGroup.add(fang);
        }
        fangGeo.dispose();
    } else {
        const collarMesh = markNamedPart(makeMesh(
            'pelt_neck_collar',
            makeRoundedBox(L.halfW * 0.54, 0.022 * S, 0.14 * S, 0.010 * S, 2, 2.3),
            matFurSpine
        ));
        collarMesh.position.set(0, L.peltTopY - 0.002 * S, L.halfL * 0.72);
        animGroup.add(collarMesh);
    }

    const rMedallion = 0.082 * S;
    const medallionGeo = makeLatheProfile([
        [0, 0], [rMedallion, 0], [rMedallion * 0.96, 0.012 * S], [0, 0.012 * S]
    ], 16);
    const medallionHost = markNamedPart(makeMesh('pelt_rear_medallion', medallionGeo, matMetal));
    const medallionZ = hasMountedHead ? -L.halfL * 0.66 : L.halfL * 0.72;
    const medallionY = hasMountedHead ? L.peltTopY - 0.004 * S : L.peltTopY + 0.008 * S;
    medallionHost.position.set(0, medallionY, medallionZ);
    animGroup.add(medallionHost);
    mountSurfaceDecal('pelt_rune_decal', medallionHost, runeDecalMat, [rMedallion * 1.72, rMedallion * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    if (trimStyle === 'nordic_studded') {
        const rStud = 0.022 * S;
        const studGeo = makeLatheProfile([
            [0, 0], [rStud, 0], [rStud * 0.92, 0.008 * S], [rStud * 0.45, 0.016 * S], [0, 0.018 * S]
        ], 10);
        const studCoords = [
            [L.halfW * 0.62, L.halfL * 0.46],
            [-L.halfW * 0.62, L.halfL * 0.46],
            [L.halfW * 0.56, 0],
            [-L.halfW * 0.56, 0],
            [L.halfW * 0.60, -L.halfL * 0.46],
            [-L.halfW * 0.60, -L.halfL * 0.46]
        ];
        for (const [idx, [sx, sz]] of studCoords.entries()) {
            const stud = makeMesh(`rug_brass_stud_${idx + 1}`, studGeo, matMetal);
            stud.position.set(sx, L.backingH + 0.002 * S, sz);
            animGroup.add(stud);
        }
        studGeo.dispose();
    } else if (trimStyle === 'scalloped_felt') {
        const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.010 * S, 0.095 * S, 0.004 * S, 1, 2.5));
        const tabCoords = [
            [L.halfW * 0.59, L.halfL * 0.20, 0.14],
            [-L.halfW * 0.59, L.halfL * 0.20, -0.14],
            [L.halfW * 0.59, -L.halfL * 0.20, -0.14],
            [-L.halfW * 0.59, -L.halfL * 0.20, 0.14]
        ];
        for (const [idx, [tx, tz, ry]] of tabCoords.entries()) {
            const tab = makeMesh(`rug_stitch_tab_${idx + 1}`, tabGeo, matLeather);
            tab.position.set(tx, L.backingH + 0.006 * S, tz);
            tab.rotation.y = ry;
            animGroup.add(tab);
        }
        tabGeo.dispose();
    } else {
        const pegGeo = makeLatheProfile([
            [0, 0], [0.016 * S, 0], [0.014 * S, 0.022 * S], [0.019 * S, 0.028 * S], [0, 0.032 * S]
        ], 8);
        const pegCoords = [
            [L.halfW * 0.72, L.halfL * 0.56],
            [-L.halfW * 0.72, L.halfL * 0.56],
            [L.halfW * 0.68, -L.halfL * 0.56],
            [-L.halfW * 0.68, -L.halfL * 0.56]
        ];
        for (const [idx, [px, pz]] of pegCoords.entries()) {
            const peg = makeMesh(`rug_bone_peg_${idx + 1}`, pegGeo, matFang);
            peg.position.set(px, 0.004 * S, pz);
            peg.rotation.set((rand() - 0.5) * 0.12, 0, (rand() - 0.5) * 0.12);
            animGroup.add(peg);
        }
        pegGeo.dispose();
    }

    addSocket('top_stack', animGroup, [0, L.peltTopY + 0.022 * S, -0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('front_entry', animGroup, [0, 0, L.halfL + 0.14 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([backingMesh, furBodyMesh, tailMesh], { name: 'col_wolf_rug_pelt', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (headGroup) {
        addAutoCollider(headGroup, { name: 'col_wolf_rug_head', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}