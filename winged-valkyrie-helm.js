// Asset: winged_valkyrie_helm | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (helmet) | Rig: hinge_mechanism (visor_pivot + crest_plume_pivot)
// Host-envelope aware Valkyrie combat helm with sculpted multi-tier wings, flip-up armored visor, and swaying crest plume.

export const meta = {
    id: 'winged_valkyrie_helm',
    name: 'Winged Valkyrie Helm',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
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
    affordances: ['equippable_head', 'articulated_visor', 'swaying_plume'],
    sceneTags: ['helmet', 'valkyrie', 'wings', 'norse', 'fantasy', 'wearable'],
    region: ['viking_nordic'],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gilded_valkyrie', options: ['gilded_valkyrie', 'frost_shieldmaiden', 'obsidian_einherjar'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.15, step: 0.05 },
        wingScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.3, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasCrestPlume: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Gilded Valkyrie', values: { colorway: 'gilded_valkyrie', fitClearance: 1.0, wingScale: 1.0, openAmount: 0.0, hasCrestPlume: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Shieldmaiden Compact', values: { colorway: 'frost_shieldmaiden', fitClearance: 0.95, wingScale: 0.75, openAmount: 0.0, hasCrestPlume: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Valkyrie Open', values: { colorway: 'gilded_valkyrie', fitClearance: 1.1, wingScale: 1.3, openAmount: 0.4, hasCrestPlume: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Einherjar Night Raid', values: { colorway: 'obsidian_einherjar', fitClearance: 1.0, wingScale: 1.15, openAmount: 0.8, hasCrestPlume: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crestless Frost Wing', values: { colorway: 'frost_shieldmaiden', fitClearance: 1.05, wingScale: 1.2, openAmount: 0.2, hasCrestPlume: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['valkyrie_spear', 'aegis_kite_shield', 'nordic_fur_cape', 'golden_aegis_wings'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, rand, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeBonePivot, registerJoint,
        makeHelmetShell, makeHelmetVisor, evalVinylHeadPoint, makeFeatherGeo,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gilded_valkyrie', 'frost_shieldmaiden', 'obsidian_einherjar'], 'gilded_valkyrie');
    const fitClearance = clamp(options.fitClearance, 0.92, 1.15, 1.0);
    const wingScale = clamp(options.wingScale, 0.75, 1.3, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasCrestPlume = options.hasCrestPlume !== undefined ? Boolean(options.hasCrestPlume) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, wingScale, openAmount, hasCrestPlume, nightMode, scale: S });

    const PALETTES = {
        gilded_valkyrie: { steel: '#C2CCD6', gold: '#D4A24C', feather: '#FFF6E5', leather: '#5A3A22', plume: '#C93B4B', core: '#FF9E2C' },
        frost_shieldmaiden: { steel: '#9FB6C9', gold: '#B8C4D0', feather: '#EEF5FB', leather: '#3B4A5A', plume: '#2F6FD6', core: '#00E5FF' },
        obsidian_einherjar: { steel: '#3A414A', gold: '#C48A3B', feather: '#525964', leather: '#2E2622', plume: '#9E2A3B', core: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.gilded_valkyrie;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const headH = 0.42 * S;
    const clr = evalWearableClearance('helmet', {
        headH,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const helmExpand = Math.max(1.08 * fitClearance, ((clr.innerRx || headH * 0.45) / (headH * 0.42)) * 1.02);
    const wallThick = 0.014 * S;
    const headCenterY = -headH * 0.48;
    const shellOut = headH * 0.46 * (helmExpand - 1.0) + wallThick;
    const visorRelY = 0.02 * headH;
    const visorRelZ = 0.02 * headH;

    const L = strictLayout({
        S,
        headH,
        fitClearance,
        wingScale,
        helmExpand,
        wallThick,
        headCenterY,
        shellOut,
        visorRelY,
        visorRelZ,
        visorPivotY: headCenterY + visorRelY,
        visorPivotZ: visorRelZ,
        rBoss: 0.032 * S,
        rRivet: 0.0085 * S,
        rGem: 0.022 * S,
        wingSpan: 0.24 * S * wingScale,
        wingHeight: 0.26 * S * wingScale,
        hasCrestPlume
    });

    const matSteel = makeMat('mat_helm_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
    });
    const matGold = makeMat('mat_helm_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matFeather = makeMat('mat_helm_feather', 'cloth_accent', {
        color: pal.feather, roughness: 0.64, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_helm_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.78, metalness: 0.03, microKind: 'leather'
    });
    const matPlume = makeMat('mat_helm_plume', 'cloth_accent', {
        color: pal.plume, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_helm_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.5,
        nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_valkyrie_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#2B313B';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E8BE68';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.055;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.56);
        ctx.lineTo(cx, cy + rad * 0.56);
        ctx.moveTo(cx - rad * 0.42, cy - rad * 0.18);
        ctx.lineTo(cx, cy - rad * 0.56);
        ctx.lineTo(cx + rad * 0.42, cy - rad * 0.18);
        ctx.moveTo(cx - rad * 0.34, cy + rad * 0.12);
        ctx.lineTo(cx, cy - rad * 0.22);
        ctx.lineTo(cx + rad * 0.34, cy + rad * 0.12);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.38, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gilded_valkyrie;
        if (matByName.mat_helm_steel) matByName.mat_helm_steel.color.set(p.steel);
        if (matByName.mat_helm_gold) matByName.mat_helm_gold.color.set(p.gold);
        if (matByName.mat_helm_feather) matByName.mat_helm_feather.color.set(p.feather);
        if (matByName.mat_helm_leather) matByName.mat_helm_leather.color.set(p.leather);
        if (matByName.mat_helm_plume) matByName.mat_helm_plume.color.set(p.plume);
        if (matByName.mat_helm_core) {
            matByName.mat_helm_core.color.set(p.core);
            setDayEmissive(matByName.mat_helm_core, p.core, 0.25);
            setNightEmissive(matByName.mat_helm_core, p.core, 1.5);
        }
    });

    const evalHelmPt = (azDeg, elDeg, extraOff = 0) => {
        const p = evalVinylHeadPoint(L.headH, azDeg, elDeg, L.shellOut + extraOff);
        return [p[0], p[1] + L.headCenterY, p[2]];
    };

    const helmCfg = {
        style: 'combat_helm',
        expand: L.helmExpand,
        crownExpand: L.helmExpand * 1.02,
        sideExpand: L.helmExpand,
        backExpand: L.helmExpand * 1.01,
        wallThick: L.wallThick,
        faceOpenHalfWDeg: 52,
        faceTopElevDeg: 18,
        faceBotElevDeg: -38,
        chinGuard: false,
        crownRidge: 0.016 * S,
        browPeak: 0.018 * S,
        browOverhang: 0.015 * S,
        cheekDropDeg: 28,
        napeDropDeg: 32,
        napeFlare: 0.018 * S,
        rimBevel: 0.008 * S
    };

    const helmShell = markNamedPart(makeMesh('helmet_shell', makeHelmetShell(L.headH, helmCfg), matSteel));
    helmShell.position.set(0, L.headCenterY, 0);
    animGroup.add(helmShell);

    const rimPts = [];
    for (let i = 0; i <= 12; i++) {
        const az = 58 + (i / 12) * 244;
        const el = -28 - Math.sin((i / 12) * Math.PI) * 8;
        rimPts.push(evalHelmPt(az, el, -L.wallThick * 0.55));
    }
    const innerRimPad = makeMesh('helmet_inner_rim_pad', makeTaperedTube(rimPts, 0.011 * S, 16, 8), matLeather);
    animGroup.add(innerRimPad);

    const spinePts = [];
    const spineRadii = [];
    const spineElList = [26, 48, 72, 90, 112, 134, 152];
    for (let i = 0; i < spineElList.length; i++) {
        const el = spineElList[i];
        const az = el <= 90 ? 0 : 180;
        const clampedEl = el <= 90 ? el : 180 - el;
        spinePts.push(evalHelmPt(az, clampedEl, 0.004 * S));
        spineRadii.push((i === 0 || i === spineElList.length - 1 ? 0.010 : 0.016) * S);
    }
    const crownSpine = markNamedPart(makeMesh('crown_spine_comb', makeTaperedTube(spinePts, spineRadii, 16, 8, {
        profile: 'd_trim', aspect: 1.4, normalHint: [0, 1, 0]
    }), matGold));
    animGroup.add(crownSpine);

    const diademPts = [];
    for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        const az = -68 + t * 136;
        const el = 18 + (1.0 - Math.abs(t - 0.5) * 2) * 11;
        diademPts.push(evalHelmPt(az, el, 0.002 * S));
    }
    const browDiadem = markNamedPart(makeMesh('brow_diadem_arch', makeTaperedTube(diademPts, 0.011 * S, 14, 8, {
        profile: 'd_trim', aspect: 1.25, normalHint: [0, 1, 0]
    }), matGold));
    animGroup.add(browDiadem);

    const browGemPos = evalHelmPt(0, 29, 0.004 * S);
    const browBezel = makeMesh('brow_gem_bezel', makeRoundedBox(0.052 * S, 0.058 * S, 0.024 * S, 0.010 * S, 2, 2.4), matGold);
    browBezel.position.set(browGemPos[0], browGemPos[1], browGemPos[2]);
    browBezel.rotation.x = -0.35;
    const browGem = markNamedPart(makeMesh('brow_rune_gem', makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), matCore, false));
    browGem.position.set(browGemPos[0], browGemPos[1] + 0.002 * S, browGemPos[2] + 0.010 * S);
    browGem.scale.set(0.82, 1.18, 0.65);
    browGem.rotation.x = -0.35;
    animGroup.add(browBezel, browGem);

    const napePts = [];
    for (let i = 0; i <= 8; i++) {
        const az = 132 + (i / 8) * 96;
        napePts.push(evalHelmPt(az, -24, 0.002 * S));
    }
    const napeTrim = makeMesh('nape_trim_bar', makeTaperedTube(napePts, 0.010 * S, 12, 6), matGold);
    animGroup.add(napeTrim);

    const rivetAzList = [148, 180, 212];
    for (let i = 0; i < rivetAzList.length; i++) {
        const rp = evalHelmPt(rivetAzList[i], -14, 0.003 * S);
        const rivet = makeMesh(`nape_rivet_${i + 1}`, new THREE.SphereGeometry(L.rRivet, 8, 6), matGold);
        rivet.position.set(rp[0], rp[1], rp[2]);
        animGroup.add(rivet);
    }

    const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', animGroup, [0, L.visorPivotY, L.visorPivotZ], {
        role: 'visor_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-85, 0] }, defaultOpenRatio: openAmount
    }));
    const visorOffset = makeOffsetGroup(visorPivot, 'visor_open_offset', {
        rot: [-openAmount * (80 * Math.PI / 180), 0, 0]
    });

    const visorGeo = makeHelmetVisor(L.headH, {
        ...helmCfg,
        visorStyle: 'tactical_armored',
        visorThick: 0.010 * S,
        domeBulge: 0.010 * S,
        keelRidge: 0.012 * S,
        noseNotch: 0.012 * S,
        visorBotElevDeg: -22,
        pivotOrigin: [0, L.visorRelY, L.visorRelZ]
    });
    const visorPlate = markNamedPart(makeMesh('visor_armored_plate', visorGeo, matSteel));
    visorOffset.add(visorPlate);

    const visorBrowPts = [];
    for (let i = 0; i <= 8; i++) {
        const az = -46 + (i / 8) * 92;
        const p = evalVinylHeadPoint(L.headH, az, 11, L.shellOut + 0.016 * S);
        visorBrowPts.push([p[0], p[1] - L.visorRelY, p[2] - L.visorRelZ]);
    }
    const visorBrowTrim = makeMesh('visor_brow_trim', makeTaperedTube(visorBrowPts, 0.008 * S, 12, 6), matGold);
    visorOffset.add(visorBrowTrim);

    const nasalTop = evalVinylHeadPoint(L.headH, 0, 12, L.shellOut + 0.020 * S);
    const nasalBot = evalVinylHeadPoint(L.headH, 0, -18, L.shellOut + 0.018 * S);
    const visorNasal = makeMesh('visor_nasal_ridge', makeTaperedTube([
        [nasalTop[0], nasalTop[1] - L.visorRelY, nasalTop[2] - L.visorRelZ],
        [nasalBot[0], nasalBot[1] - L.visorRelY, nasalBot[2] - L.visorRelZ]
    ], [0.010 * S, 0.007 * S], 8, 6), matGold);
    visorOffset.add(visorNasal);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const slitInner = evalVinylHeadPoint(L.headH, sgn * 10, 2, L.shellOut + 0.018 * S);
        const slitOuter = evalVinylHeadPoint(L.headH, sgn * 32, 5, L.shellOut + 0.016 * S);
        const visorSlit = makeMesh(`visor_rune_slit_${side}`, makeTaperedTube([
            [slitInner[0], slitInner[1] - L.visorRelY, slitInner[2] - L.visorRelZ],
            [slitOuter[0], slitOuter[1] - L.visorRelY, slitOuter[2] - L.visorRelZ]
        ], [0.0055 * S, 0.004 * S], 8, 6), matCore, false);
        visorOffset.add(visorSlit);
    }

    const bossProfile = [
        [0, -0.016 * S],
        [L.rBoss * 1.05, -0.014 * S],
        [L.rBoss * 1.12, 0.004 * S],
        [L.rBoss * 0.96, 0.015 * S],
        [0, 0.016 * S]
    ];

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const templePt = evalHelmPt(sgn * 86, 4, -0.006 * S);

        const bossGeo = makeLatheProfile(bossProfile, 16);
        const templeBoss = markNamedPart(makeMesh(`temple_boss_${side}`, bossGeo, matGold));
        templeBoss.position.set(templePt[0], L.visorPivotY, L.visorPivotZ);
        templeBoss.rotation.z = -sgn * Math.PI * 0.5;
        animGroup.add(templeBoss);

        mountSurfaceDecal(`temple_rune_decal_${side}`, templeBoss, matRuneDecal, [L.rBoss * 1.62, L.rBoss * 1.62], {
            face: sgn > 0 ? '+x' : '-x',
            shape: 'circle',
            surfaceOffset: 0.0045 * S,
            parent: animGroup
        });

        const wingRoot = [templePt[0] + sgn * 0.006 * S, L.visorPivotY + 0.012 * S, L.visorPivotZ - 0.012 * S];
        const wingBracket = makeMesh(`wing_mount_bracket_${side}`, makeRoundedBox(0.030 * S, 0.056 * S, 0.048 * S, 0.009 * S, 2, 2.4), matGold);
        wingBracket.position.set(wingRoot[0], wingRoot[1], wingRoot[2] - 0.010 * S);
        wingBracket.rotation.x = 0.28;
        wingBracket.rotation.z = -sgn * 0.18;
        animGroup.add(wingBracket);

        const sparPts = [
            [wingRoot[0] - sgn * 0.008 * S, wingRoot[1] - 0.004 * S, wingRoot[2]],
            [wingRoot[0] + sgn * 0.055 * S * wingScale, wingRoot[1] + 0.075 * S * wingScale, wingRoot[2] - 0.060 * S * wingScale],
            [wingRoot[0] + sgn * 0.105 * S * wingScale, wingRoot[1] + 0.185 * S * wingScale, wingRoot[2] - 0.145 * S * wingScale],
            [wingRoot[0] + sgn * 0.125 * S * wingScale, wingRoot[1] + 0.255 * S * wingScale, wingRoot[2] - 0.215 * S * wingScale]
        ];
        const wingSpar = markNamedPart(makeMesh(`wing_leading_spar_${side}`, makeTaperedTube(sparPts, [
            0.014 * S, 0.012 * S, 0.009 * S, 0.0045 * S
        ], 12, 8), matGold));
        animGroup.add(wingSpar);

        const primaryCount = 5;
        for (let i = 0; i < primaryCount; i++) {
            const t = i / (primaryCount - 1);
            const segIdx = Math.min(2, Math.floor(t * 2.4));
            const localT = (t * 2.4) - segIdx;
            const p0 = sparPts[segIdx];
            const p1 = sparPts[segIdx + 1];
            const fx = p0[0] + (p1[0] - p0[0]) * localT - sgn * 0.004 * S;
            const fy = p0[1] + (p1[1] - p0[1]) * localT - 0.006 * S;
            const fz = p0[2] + (p1[2] - p0[2]) * localT + 0.004 * S;
            const fLen = (0.145 + t * 0.095) * S * wingScale;
            const fWid = (0.042 - t * 0.008) * S * wingScale;
            const fGeo = makeFeatherGeo(fLen, fWid, 0.010 * S, {
                segL: 5, ringPts: 6, droop: 0.08, curveX: sgn * 0.12, side, style: 'avian_organic'
            });
            const fMesh = makeMesh(`wing_primary_${i + 1}_${side}`, fGeo, matFeather);
            fMesh.position.set(fx, fy, fz);
            fMesh.rotation.order = 'YXZ';
            fMesh.rotation.y = Math.PI - sgn * (0.28 + t * 0.16);
            fMesh.rotation.x = -(0.32 + t * 0.42) + (rand() - 0.5) * 0.04;
            fMesh.rotation.z = sgn * (0.22 - t * 0.06);
            animGroup.add(fMesh);
        }

        const covertCount = 3;
        for (let i = 0; i < covertCount; i++) {
            const t = i / (covertCount - 1);
            const p0 = sparPts[0];
            const p1 = sparPts[2];
            const cx = p0[0] + (p1[0] - p0[0]) * (0.18 + t * 0.58) + sgn * 0.010 * S;
            const cy = p0[1] + (p1[1] - p0[1]) * (0.18 + t * 0.58) - 0.004 * S;
            const cz = p0[2] + (p1[2] - p0[2]) * (0.18 + t * 0.58);
            const cLen = (0.088 + t * 0.036) * S * wingScale;
            const cWid = (0.032 - t * 0.004) * S * wingScale;
            const cGeo = makeFeatherGeo(cLen, cWid, 0.008 * S, {
                segL: 4, ringPts: 6, droop: 0.06, curveX: sgn * 0.10, side, style: 'avian_organic'
            });
            const cMesh = makeMesh(`wing_covert_${i + 1}_${side}`, cGeo, matGold);
            cMesh.position.set(cx, cy, cz);
            cMesh.rotation.order = 'YXZ';
            cMesh.rotation.y = Math.PI - sgn * (0.34 + t * 0.12);
            cMesh.rotation.x = -(0.24 + t * 0.34);
            cMesh.rotation.z = sgn * 0.26;
            animGroup.add(cMesh);
        }

        const strapTop = evalHelmPt(sgn * 74, -22, -0.004 * S);
        const strapBot = evalHelmPt(sgn * 62, -46, -0.002 * S);
        const chinStrap = makeMesh(`chin_strap_loop_${side}`, makeTaperedTube([strapTop, strapBot], [0.009 * S, 0.007 * S], 8, 6, {
            profile: 'strap', aspect: 1.5
        }), matLeather);
        animGroup.add(chinStrap);

        addCollider({
            name: `col_helm_wing_${side}`,
            type: 'box',
            parentNode: animGroup,
            center: [wingRoot[0] + sgn * 0.08 * S * wingScale, wingRoot[1] + 0.13 * S * wingScale, wingRoot[2] - 0.13 * S * wingScale],
            rot: [0.35, -sgn * 0.25, -sgn * 0.20],
            halfExtents: [0.055 * S * wingScale, 0.14 * S * wingScale, 0.13 * S * wingScale],
            layer: 'equipment'
        });
    }

    const charmAnchor = evalHelmPt(78, -14, 0.006 * S);
    const charmChain = makeMesh('asymmetric_charm_strap_l', makeTaperedTube([
        charmAnchor,
        [charmAnchor[0] + 0.012 * S, charmAnchor[1] - 0.048 * S, charmAnchor[2] + 0.006 * S]
    ], [0.005 * S, 0.004 * S], 6, 6), matGold);
    const charmPend = makeMesh('asymmetric_rune_charm_l', makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)), matCore, false);
    charmPend.position.set(charmAnchor[0] + 0.012 * S, charmAnchor[1] - 0.056 * S, charmAnchor[2] + 0.006 * S);
    charmPend.scale.set(0.75, 1.35, 0.65);
    animGroup.add(charmChain, charmPend);

    const plumeAnchor = evalHelmPt(180, 72, 0.006 * S);
    if (hasCrestPlume) {
        const plumeSocket = makeMesh('plume_holder_socket', makeRoundedBox(0.042 * S, 0.044 * S, 0.056 * S, 0.010 * S, 2, 2.4), matGold);
        plumeSocket.position.set(plumeAnchor[0], plumeAnchor[1], plumeAnchor[2]);
        plumeSocket.rotation.x = -0.32;
        animGroup.add(plumeSocket);

        const crestPlumePivot = markNamedPart(makeBonePivot('crest_plume_pivot', animGroup, [plumeAnchor[0], plumeAnchor[1] + 0.014 * S, plumeAnchor[2] - 0.006 * S], {
            role: 'plume_sway', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 30], z: [-25, 25] }
        }));

        const plumeClamp = makeMesh('plume_clamp_ring', new THREE.TorusGeometry(0.019 * S, 0.005 * S, 8, 12), matGold);
        plumeClamp.rotation.x = Math.PI * 0.5;
        crestPlumePivot.add(plumeClamp);

        const plumePts = [
            [0, -0.008 * S, 0],
            [0, 0.065 * S, -0.035 * S],
            [0, 0.075 * S, -0.125 * S],
            [0, 0.015 * S, -0.225 * S],
            [0, -0.095 * S, -0.285 * S],
            [0, -0.195 * S, -0.305 * S]
        ];
        const plumeRadii = [0.015 * S, 0.032 * S, 0.042 * S, 0.036 * S, 0.024 * S, 0.008 * S];
        const plumeRig = makeSkinnedTube('crest_plume_mesh', plumePts, plumeRadii, matPlume, {
            boneCount: 3,
            bonePrefix: 'plume',
            parent: crestPlumePivot,
            pinRoot: true,
            tubularSeg: 16,
            radialSeg: 8,
            profile: 'ribbon',
            aspect: 1.45,
            normalHint: [0, 1, 0]
        });
        for (const b of plumeRig.bones) {
            registerJoint(b, {
                role: 'plume_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 25], z: [-22, 22] }
            });
        }
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'flatten_crown'
    });
    addSocket('crest_mount', animGroup, [plumeAnchor[0], plumeAnchor[1] + 0.035 * S, plumeAnchor[2]], [0, 0, 0], {
        accepts: ['vfx_status']
    });

    addCollider({
        name: 'col_helm_dome',
        type: 'sphere',
        parentNode: animGroup,
        center: [0, L.headCenterY + 0.02 * S, -0.01 * S],
        radius: 0.23 * S * fitClearance,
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