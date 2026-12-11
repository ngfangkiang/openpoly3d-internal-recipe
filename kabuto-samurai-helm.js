// Asset: kabuto_samurai_helm | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (#5) | Rig: hinge_mechanism | Pivot: attach-point (locked)
// Features: Double-walled sujibachi hachi, hinged armored menpo visor, tiered shikoro & skinned plume.

export const meta = {
    id: 'kabuto_samurai_helm',
    name: 'Kabuto Samurai Helm',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.36,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'flatten_crown'
    },
    affordances: ['equippable_head', 'hinged_visor', 'samurai_armor'],
    sceneTags: ['helmet', 'samurai', 'kabuto', 'feudal_japan', 'wearable', 'armor'],
    region: ['feudal_japan'],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_shogun', options: ['crimson_shogun', 'obsidian_ronin', 'azure_daimyo'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.95, max: 1.15, step: 0.05 },
        shikoroTiers: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasPlumeTassel: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Shogun', values: { colorway: 'crimson_shogun', fitClearance: 1.0, shikoroTiers: 4, hasPlumeTassel: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Ashigaru', values: { colorway: 'obsidian_ronin', fitClearance: 0.95, shikoroTiers: 3, hasPlumeTassel: false, openAmount: 0.8, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Daimyo', values: { colorway: 'azure_daimyo', fitClearance: 1.10, shikoroTiers: 5, hasPlumeTassel: true, openAmount: 0.0, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ronin', values: { colorway: 'obsidian_ronin', fitClearance: 1.05, shikoroTiers: 4, hasPlumeTassel: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Visor Duelist', values: { colorway: 'crimson_shogun', fitClearance: 1.0, shikoroTiers: 3, hasPlumeTassel: true, openAmount: 1.0, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['samurai_katana_blade', 'oni_menpo_mask', 'feudal_sashimono_banner', 'shogun_o_yoroi_cape'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, lodSeg, strictLayout,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeHelmetShell, makeHelmetVisor, evalVinylHeadPoint, makeStrutBetween,
        makeBonePivot, mountPivotAtLocal, makeOffsetGroup, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_shogun', 'obsidian_ronin', 'azure_daimyo'], 'crimson_shogun');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.15, 1.0);
    const shikoroTiers = clampInt(options.shikoroTiers, 3, 5, 4);
    const hasPlumeTassel = options.hasPlumeTassel !== undefined ? Boolean(options.hasPlumeTassel) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, shikoroTiers, hasPlumeTassel, openAmount, nightMode, scale: S });

    const PALETTES = {
        crimson_shogun: { lacquer: '#B82936', iron: '#343A44', brass: '#D8A84E', cord: '#E9D4A4', emissive: '#FF9E2C' },
        obsidian_ronin: { lacquer: '#2A303A', iron: '#444C58', brass: '#C89246', cord: '#C93B4B', emissive: '#FF3B6B' },
        azure_daimyo: { lacquer: '#2454A6', iron: '#384252', brass: '#E2BF66', cord: '#EEF3F8', emissive: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_shogun;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const headH = 0.42 * S;
    const clr = evalWearableClearance('helmet', {
        headH,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const expand = 1.09 * fitClearance;
    const crownExpand = 1.11 * fitClearance;
    const sideExpand = 1.10 * fitClearance;
    const backExpand = 1.11 * fitClearance;
    const wallThick = 0.022 * S;
    const headCenterY = -headH * 0.48;

    const crownRef = evalVinylHeadPoint(headH, 0, 90, 0);
    const browRef = evalVinylHeadPoint(headH, 0, 22, 0);
    const sideRef = evalVinylHeadPoint(headH, 90, 6, 0);
    const backRef = evalVinylHeadPoint(headH, 180, 4, 0);

    const L = strictLayout({
        S,
        headH,
        headCenterY,
        expand,
        crownExpand,
        sideExpand,
        backExpand,
        wallThick,
        innerRx: Math.max(0.19 * S, (clr.innerRx || 0.21 * S)),
        innerRz: Math.max(0.19 * S, (clr.innerRz || 0.21 * S)),
        crownTopY: headCenterY + crownRef[1] * crownExpand + wallThick * 0.72,
        browY: headCenterY + browRef[1] * crownExpand,
        frontRimZ: browRef[2] * expand + wallThick * 0.85,
        sideRimX: Math.abs(sideRef[0]) * sideExpand + wallThick * 0.82,
        backRimZ: backRef[2] * backExpand - wallThick * 0.82,
        visorPivotY: headCenterY + 0.015 * S,
        visorPivotZ: 0.018 * S,
        trunnionX: Math.abs(sideRef[0]) * sideExpand + wallThick * 0.92,
        shikoroTopY: headCenterY - 0.032 * S,
        shikoroStepY: 0.034 * S,
        shikoroBaseR: Math.abs(sideRef[0]) * sideExpand + wallThick * 1.15,
        shikoroFlareR: 0.022 * S,
        shikoroTiers,
        backKnotY: headCenterY + 0.012 * S,
        backKnotZ: backRef[2] * backExpand - wallThick * 1.05
    });

    const evalOuterShellPt = (azDeg, elDeg, extraOut = 0) => {
        const p = evalVinylHeadPoint(L.headH, azDeg, elDeg, 0);
        const zMul = p[2] >= 0 ? L.expand : L.backExpand;
        const sx = p[0] * L.sideExpand;
        const sy = p[1] * L.crownExpand;
        const sz = p[2] * zMul;
        const len = Math.hypot(sx, sy, sz) || 1;
        const out = L.wallThick * 0.72 + extraOut;
        return [sx + (sx / len) * out, L.headCenterY + sy + (sy / len) * out, sz + (sz / len) * out];
    };

    const matLacquer = makeMat('mat_kabuto_lacquer', 'primary_surface', {
        color: pal.lacquer, roughness: 0.34, metalness: 0.08,
        clearcoat: 0.48, clearcoatRoughness: 0.20, aoMode: 'warm', aoBottom: 0.76, aoTop: 1.06
    });
    const matIron = makeMat('mat_kabuto_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.48, metalness: 0.46, hdrMetalness: 0.82,
        microKind: 'metal', aoMode: 'cool'
    });
    const matBrass = makeMat('mat_kabuto_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90,
        aoMode: 'warm'
    });
    const matCord = makeMat('mat_kabuto_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.82, metalness: 0.02,
        microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matEmissive = makeMat('mat_kabuto_emissive', 'emissive_core', {
        color: pal.emissive, roughness: 0.14, metalness: 0.12,
        emissive: pal.emissive, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: pal.emissive, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.emissive, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matKamonDecal = makeCanvasDecal('mat_kabuto_kamon', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.45;
        ctx.fillStyle = '#24191A';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E5BE66';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E5BE66';
        for (let k = 0; k < 3; k++) {
            const ang = (k * Math.PI * 2) / 3 - Math.PI * 0.5;
            const px = cx + Math.cos(ang) * rOuter * 0.34;
            const py = cy + Math.sin(ang) * rOuter * 0.34;
            ctx.beginPath();
            ctx.arc(px, py, rOuter * 0.20, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(cx, cy, rOuter * 0.56, ang, ang + 1.15);
            ctx.arc(cx, cy, rOuter * 0.36, ang + 1.15, ang, true);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#24191A';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_shogun;
        if (matByName.mat_kabuto_lacquer) matByName.mat_kabuto_lacquer.color.set(p.lacquer);
        if (matByName.mat_kabuto_iron) matByName.mat_kabuto_iron.color.set(p.iron);
        if (matByName.mat_kabuto_brass) matByName.mat_kabuto_brass.color.set(p.brass);
        if (matByName.mat_kabuto_cord) matByName.mat_kabuto_cord.color.set(p.cord);
        if (matByName.mat_kabuto_emissive) {
            matByName.mat_kabuto_emissive.color.set(p.emissive);
            setDayEmissive(matByName.mat_kabuto_emissive, p.emissive, 0.20);
            setNightEmissive(matByName.mat_kabuto_emissive, p.emissive, 1.45);
        }
    });

    const helmCfg = {
        style: 'open_face',
        expand: L.expand,
        crownExpand: L.crownExpand,
        sideExpand: L.sideExpand,
        backExpand: L.backExpand,
        wallThick: L.wallThick,
        faceOpenHalfWDeg: 56,
        faceTopElevDeg: 24,
        faceBotElevDeg: -36,
        cheekDropDeg: 18,
        napeDropDeg: 24,
        browPeak: 0.022 * S,
        browOverhang: 0.028 * S,
        napeFlare: 0.028 * S,
        rimBevel: 0.008 * S,
        segA: lodSeg(28, 16),
        segR: lodSeg(14, 8)
    };

    const hachiMesh = markNamedPart(makeMesh('kabuto_hachi_bowl', makeHelmetShell(L.headH, helmCfg), matLacquer));
    hachiMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(hachiMesh);

    const ribAngles = [0, 40, -40, 80, -80, 120, -120, 160, -160];
    for (const [idx, az] of ribAngles.entries()) {
        const elStart = Math.abs(az) < 55 ? 28 : 10;
        const pts = [];
        for (let k = 0; k <= 5; k++) {
            const el = elStart + (84 - elStart) * (k / 5);
            pts.push(evalOuterShellPt(az, el, 0.004 * S));
        }
        const ribGeo = makeTaperedTube(pts, [0.0075 * S, 0.009 * S, 0.008 * S, 0.006 * S], lodSeg(10, 6), lodSeg(6, 5), {
            profile: 'd_trim', aspect: 1.25
        });
        animGroup.add(makeMesh(`hachi_suji_rib_${idx + 1}`, ribGeo, idx === 0 ? matBrass : matIron));
    }

    const tehenProfile = [
        [0, 0],
        [0.056 * S, 0],
        [0.060 * S, 0.010 * S],
        [0.048 * S, 0.022 * S],
        [0.036 * S, 0.026 * S],
        [0.022 * S, 0.018 * S],
        [0, 0.016 * S]
    ];
    const tehenMesh = markNamedPart(makeMesh('kabuto_tehen_crown', makeLatheProfile(tehenProfile, lodSeg(18, 12)), matBrass));
    tehenMesh.position.set(0, L.crownTopY - 0.012 * S, 0);
    animGroup.add(tehenMesh);

    const tehenInner = makeMesh('kabuto_tehen_core', makeLatheProfile([[0, 0], [0.024 * S, 0], [0.020 * S, 0.012 * S], [0, 0.014 * S]], lodSeg(14, 10)), matLacquer);
    tehenInner.position.set(0, L.crownTopY + 0.002 * S, 0);
    animGroup.add(tehenInner);

    const brimPts = [];
    for (let k = 0; k <= 8; k++) {
        const az = -54 + 108 * (k / 8);
        const rad = (az * Math.PI) / 180;
        const p = evalOuterShellPt(az, 22, 0.018 * S);
        brimPts.push([p[0] * 1.04, p[1] - 0.006 * S + Math.cos(rad) * 0.008 * S, p[2] + Math.cos(rad) * 0.042 * S]);
    }
    const mabisashiMesh = markNamedPart(makeMesh('kabuto_mabisashi_brim', makeTaperedTube(brimPts, [0.012 * S, 0.018 * S, 0.020 * S, 0.018 * S, 0.012 * S], lodSeg(16, 10), lodSeg(8, 6), {
        profile: 'ribbon', aspect: 0.48, normalHint: [0, 1, 0], capEnds: true
    }), matLacquer));
    animGroup.add(mabisashiMesh);

    const brimTrimPts = brimPts.map((pt) => [pt[0] * 1.02, pt[1] - 0.002 * S, pt[2] + 0.014 * S]);
    animGroup.add(makeMesh('kabuto_mabisashi_trim', makeTaperedTube(brimTrimPts, 0.0065 * S, lodSeg(16, 10), lodSeg(6, 5), { capEnds: true }), matBrass));

    for (const [rIdx, az] of [-36, -18, 0, 18, 36].entries()) {
        const rp = evalOuterShellPt(az, 25, 0.014 * S);
        const rivet = makeMesh(`brow_rivet_${rIdx + 1}`, new THREE.SphereGeometry(0.0085 * S, 8, 6), matBrass);
        rivet.position.set(rp[0], rp[1] + 0.004 * S, rp[2] + 0.016 * S);
        animGroup.add(rivet);
    }

    const maedateBase = markNamedPart(makeMesh('maedate_crest_mount', makeRoundedBox(0.068 * S, 0.064 * S, 0.036 * S, 0.012 * S, 2, 2.5), matBrass));
    maedateBase.position.set(0, L.browY + 0.046 * S, L.frontRimZ + 0.016 * S);
    maedateBase.rotation.x = -0.22;
    animGroup.add(maedateBase);

    for (const [sIdx, sgn] of [1, -1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hornPts = [
            [sgn * 0.018 * S, L.browY + 0.052 * S, L.frontRimZ + 0.022 * S],
            [sgn * 0.088 * S, L.browY + 0.112 * S, L.frontRimZ + 0.048 * S],
            [sgn * 0.172 * S, L.browY + 0.215 * S, L.frontRimZ + 0.042 * S],
            [sgn * 0.215 * S, L.browY + 0.320 * S, L.frontRimZ + 0.018 * S],
            [sgn * 0.168 * S, L.browY + 0.378 * S, L.frontRimZ - 0.004 * S]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.018 * S, 0.024 * S, 0.022 * S, 0.014 * S, 0.004 * S], lodSeg(16, 10), lodSeg(8, 6), {
            profile: 'blade_lock', aspect: 0.42, normalHint: [0, 0, 1], capEnds: true
        });
        animGroup.add(markNamedPart(makeMesh(`kuwagata_horn_${tag}`, hornGeo, matBrass)));
        if (sIdx === 0) {
            const charmPts = [
                [L.sideRimX + 0.012 * S, L.browY - 0.020 * S, L.frontRimZ * 0.28],
                [L.sideRimX + 0.030 * S, L.browY - 0.072 * S, L.frontRimZ * 0.22],
                [L.sideRimX + 0.036 * S, L.browY - 0.118 * S, L.frontRimZ * 0.18]
            ];
            animGroup.add(makeMesh('asymmetric_jade_cord_l', makeTaperedTube(charmPts, 0.0045 * S, 8, 6, { capEnds: true }), matCord));
            const bead = makeMesh('asymmetric_spirit_bead_l', makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)), matEmissive, false);
            bead.position.set(L.sideRimX + 0.036 * S, L.browY - 0.124 * S, L.frontRimZ * 0.18);
            animGroup.add(bead);
        }
    }

    const sunDisc = markNamedPart(makeMesh('maedate_sun_disc', makeLatheProfile([
        [0, -0.010 * S],
        [0.056 * S, -0.010 * S],
        [0.060 * S, 0],
        [0.054 * S, 0.010 * S],
        [0, 0.010 * S]
    ], lodSeg(20, 12)), matBrass));
    sunDisc.rotation.x = Math.PI * 0.5 - 0.16;
    sunDisc.position.set(0, L.browY + 0.128 * S, L.frontRimZ + 0.034 * S);
    animGroup.add(sunDisc);

    mountSurfaceDecal('maedate_kamon_decal', sunDisc, matKamonDecal, [0.094 * S, 0.094 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.browY + 0.048 * S, L.frontRimZ + 0.036 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    corePivot.add(makeMesh('maedate_spirit_gem', makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)), matEmissive, false));

    const fukiPts = [
        [-0.036 * S, -0.048 * S],
        [0.038 * S, -0.040 * S],
        [0.048 * S, 0.012 * S],
        [0.030 * S, 0.052 * S],
        [-0.032 * S, 0.044 * S],
        [-0.046 * S, 0.002 * S]
    ];
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fukiWing = markNamedPart(makeMesh(`fukigaeshi_wing_${tag}`, makeBeveledExtrude(fukiPts, 0.014 * S, 0.004 * S, {
            axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
        }), matLacquer));
        fukiWing.position.set(sgn * (L.sideRimX + 0.012 * S), L.browY - 0.026 * S, L.frontRimZ * 0.36);
        fukiWing.rotation.set(0.08, sgn * 0.34, -sgn * 0.22);
        animGroup.add(fukiWing);

        const fukiTrim = makeMesh(`fukigaeshi_boss_${tag}`, makeLatheProfile([
            [0, -0.006 * S], [0.026 * S, -0.006 * S], [0.028 * S, 0.004 * S], [0.020 * S, 0.009 * S], [0, 0.009 * S]
        ], lodSeg(14, 10)), matBrass);
        fukiTrim.position.set(sgn * (L.sideRimX + 0.020 * S), L.browY - 0.026 * S, L.frontRimZ * 0.36);
        fukiTrim.rotation.set(0, sgn * 0.34, -sgn * (Math.PI * 0.5 + 0.22));
        animGroup.add(fukiTrim);

        const trunnion = makeMesh(`visor_trunnion_${tag}`, makeLatheProfile([
            [0, -0.016 * S], [0.018 * S, -0.016 * S], [0.020 * S, 0.008 * S], [0.012 * S, 0.014 * S], [0, 0.014 * S]
        ], lodSeg(12, 8)), matBrass);
        trunnion.position.set(sgn * L.trunnionX, L.visorPivotY, L.visorPivotZ);
        trunnion.rotation.z = -sgn * Math.PI * 0.5;
        animGroup.add(trunnion);
    }

    const tierSegs = lodSeg(22, 14);
    for (let t = 0; t < L.shikoroTiers; t++) {
        const rTierX = L.shikoroBaseR + t * L.shikoroFlareR;
        const rTierZ = L.shikoroBaseR * 0.96 + t * L.shikoroFlareR;
        const yTier = L.shikoroTopY - t * L.shikoroStepY;
        const arcSpan = 2.04 - t * 0.04;
        const arcPts = [];
        for (let k = 0; k <= 12; k++) {
            const ang = -arcSpan + (2 * arcSpan * k) / 12;
            arcPts.push([Math.sin(ang) * rTierX, yTier - Math.cos(ang) * 0.010 * S, -Math.cos(ang) * rTierZ]);
        }
        const plateMat = t === L.shikoroTiers - 1 ? matBrass : matLacquer;
        const tierGeo = makeTaperedTube(arcPts, 0.014 * S, tierSegs, lodSeg(8, 6), {
            profile: 'ribbon', aspect: 2.35, normalHint: [0, 1, 0], capEnds: true
        });
        animGroup.add(markNamedPart(makeMesh(`shikoro_tier_${t + 1}`, tierGeo, plateMat)));
    }

    const laceAngles = [-1.45, -0.78, 0, 0.78, 1.45];
    for (const [lIdx, ang] of laceAngles.entries()) {
        for (const pairOff of [-0.055, 0.055]) {
            const a = ang + pairOff;
            const cordPts = [];
            for (let t = 0; t < L.shikoroTiers; t++) {
                const rTierX = L.shikoroBaseR + t * L.shikoroFlareR + 0.008 * S;
                const rTierZ = L.shikoroBaseR * 0.96 + t * L.shikoroFlareR + 0.008 * S;
                const yTier = L.shikoroTopY - t * L.shikoroStepY - Math.cos(a) * 0.010 * S;
                cordPts.push([Math.sin(a) * rTierX, yTier, -Math.cos(a) * rTierZ]);
            }
            const tag = pairOff < 0 ? 'a' : 'b';
            animGroup.add(makeMesh(`odoshi_lace_${lIdx + 1}_${tag}`, makeTaperedTube(cordPts, 0.0055 * S, lodSeg(10, 6), 6, {
                profile: 'strap', aspect: 1.5, capEnds: true
            }), matCord));
        }
    }

    const agemakiRing = markNamedPart(makeMesh('agemaki_back_ring', makeLatheProfile([
        [0, -0.012 * S], [0.022 * S, -0.012 * S], [0.024 * S, 0.008 * S], [0.014 * S, 0.012 * S], [0, 0.012 * S]
    ], lodSeg(12, 8)), matBrass));
    agemakiRing.rotation.x = -Math.PI * 0.5;
    agemakiRing.position.set(0, L.backKnotY, L.backKnotZ);
    animGroup.add(agemakiRing);

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bowPts = [
            [0, L.backKnotY, L.backKnotZ - 0.008 * S],
            [sgn * 0.052 * S, L.backKnotY + 0.026 * S, L.backKnotZ - 0.024 * S],
            [sgn * 0.068 * S, L.backKnotY - 0.010 * S, L.backKnotZ - 0.028 * S],
            [sgn * 0.024 * S, L.backKnotY - 0.018 * S, L.backKnotZ - 0.014 * S],
            [0, L.backKnotY - 0.006 * S, L.backKnotZ - 0.010 * S]
        ];
        animGroup.add(makeMesh(`agemaki_bow_${tag}`, makeTaperedTube(bowPts, 0.0095 * S, lodSeg(12, 8), 6, { capEnds: true }), matCord));
    }

    if (hasPlumeTassel) {
        const plumePivot = markNamedPart(makeBonePivot('crest_plume_pivot', animGroup, [0, L.backKnotY - 0.006 * S, L.backKnotZ - 0.016 * S], {
            role: 'crest_plume', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 45], z: [-25, 25] }
        }));
        const plumeCollar = makeMesh('plume_tassel_collar', makeLatheProfile([
            [0, 0], [0.016 * S, 0], [0.018 * S, -0.018 * S], [0, -0.018 * S]
        ], lodSeg(10, 8)), matBrass);
        plumePivot.add(plumeCollar);

        const rearClearZ = -(L.shikoroTiers * L.shikoroFlareR + 0.055 * S);
        const plumePts = [
            [0, 0, 0],
            [0, -0.055 * S, rearClearZ * 0.45],
            [0, -0.145 * S, rearClearZ * 0.85],
            [0, -0.245 * S, rearClearZ * 1.10]
        ];
        makeSkinnedTube('kabuto_plume_tassel', plumePts, [0.016 * S, 0.028 * S, 0.020 * S, 0.007 * S], matCord, {
            boneCount: 3, bonePrefix: 'plume', parent: plumePivot, pinRoot: true,
            tubularSeg: lodSeg(14, 10), radialSeg: lodSeg(8, 6),
            profile: 'ribbon', aspect: 1.45, normalHint: [0, 0, 1]
        });
    }

    const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', animGroup, [0, L.visorPivotY, L.visorPivotZ], {
        role: 'visor_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-85, 0] }, defaultOpenRatio: openAmount
    }));
    const visorOffset = makeOffsetGroup(visorPivot, 'visor_open_offset', { rot: [-openAmount * (Math.PI * 0.42), 0, 0] });

    const visorGeo = makeHelmetVisor(L.headH, {
        ...helmCfg,
        visorStyle: 'tactical_armored',
        visorBotElevDeg: -36,
        keelRidge: 0.015 * S,
        noseNotch: 0.010 * S,
        pivotOrigin: [0, L.visorPivotY - L.headCenterY, L.visorPivotZ]
    });
    const visorMesh = markNamedPart(makeMesh('kabuto_menpo_visor', visorGeo, matIron));
    visorOffset.add(visorMesh);

    const visorFrontZ = L.frontRimZ - L.visorPivotZ + 0.014 * S;
    const visorTrimPts = [
        [-0.115 * S, 0.022 * S, visorFrontZ - 0.048 * S],
        [-0.052 * S, 0.036 * S, visorFrontZ - 0.006 * S],
        [0, 0.024 * S, visorFrontZ + 0.008 * S],
        [0.052 * S, 0.036 * S, visorFrontZ - 0.006 * S],
        [0.115 * S, 0.022 * S, visorFrontZ - 0.048 * S]
    ];
    visorOffset.add(makeMesh('visor_brow_crest_trim', makeTaperedTube(visorTrimPts, 0.0065 * S, lodSeg(12, 8), 6, { capEnds: true }), matBrass));

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `visor_hinge_arm_${tag}`,
            [sgn * (L.trunnionX - 0.006 * S), 0, 0],
            [sgn * (L.innerRx * 0.88), -0.012 * S, visorFrontZ * 0.62],
            [0.010 * S, 0.008 * S],
            matBrass,
            { embed: 0.012 * S, radialSeg: 6, parent: visorOffset }
        );
        const opticSlit = makeMesh(`visor_optic_slit_${tag}`, makeRoundedBox(0.044 * S, 0.010 * S, 0.014 * S, 0.003 * S, 2, 2.4), matEmissive, false);
        opticSlit.position.set(sgn * 0.052 * S, 0.008 * S, visorFrontZ - 0.004 * S);
        opticSlit.rotation.set(0, sgn * 0.28, -sgn * 0.14);
        visorOffset.add(opticSlit);
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'flatten_crown'
    });

    addAutoCollider(hachiMesh, { name: 'col_kabuto_dome', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addCollider({
        name: 'col_kabuto_crest', type: 'box', parentNode: animGroup,
        center: [0, L.browY + 0.18 * S, L.frontRimZ + 0.03 * S],
        halfExtents: [0.22 * S, 0.16 * S, 0.055 * S], layer: 'equipment'
    });
    addCollider({
        name: 'col_kabuto_visor', type: 'box', parentNode: visorPivot,
        center: [0, -0.02 * S, visorFrontZ * 0.65],
        halfExtents: [0.14 * S, 0.08 * S, 0.06 * S], layer: 'equipment'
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