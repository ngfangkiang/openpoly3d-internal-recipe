// Asset: inquisitor_witch_hunter | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Gothic Inquisitor Witch-Hunter with layered trench coat, storm capelet,
// split articulated coattails, silver-stake bandolier, reliquary lantern, and buckled capotain hat.

export const meta = {
    id: 'inquisitor_witch_hunter',
    name: 'Inquisitor Witch-Hunter',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'inquisitor', 'witch_hunter', 'gothic', 'ranger', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_inquisitor', options: ['obsidian_inquisitor', 'crimson_templar', 'ashen_exorcist'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.88, max: 1.18, step: 0.06 },
        headgearStyle: { type: 'select', group: 'structure', default: 'capotain_hat', options: ['capotain_hat', 'inquisitor_hood', 'bare_head'] },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Inquisitor',
            values: { colorway: 'obsidian_inquisitor', accentColor: '', buildWidth: 1.04, headgearStyle: 'capotain_hat', pauldronsTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Unmasked Exorcist',
            values: { colorway: 'ashen_exorcist', accentColor: '', buildWidth: 0.88, headgearStyle: 'bare_head', pauldronsTier: 1, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Templar',
            values: { colorway: 'crimson_templar', accentColor: '', buildWidth: 1.18, headgearStyle: 'capotain_hat', pauldronsTier: 3, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Midnight Vigil',
            values: { colorway: 'obsidian_inquisitor', accentColor: '#FF9E2C', buildWidth: 1.04, headgearStyle: 'inquisitor_hood', pauldronsTier: 2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Hooded Stalker',
            values: { colorway: 'crimson_templar', accentColor: '#00E5FF', buildWidth: 0.94, headgearStyle: 'inquisitor_hood', pauldronsTier: 1, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['witch_hunter_flintlock', 'silver_inquisitor_rapier', 'sanctified_relic_lantern', 'gothic_cathedral_archway'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, makeBonePivot, mountPivotAtLocal,
        makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeSubdividedSheet, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, makeHoodShell, makeFeatherGeo,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_inquisitor', 'crimson_templar', 'ashen_exorcist'], 'obsidian_inquisitor');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.04);
    const headgearStyle = pick(options.headgearStyle, ['capotain_hat', 'inquisitor_hood', 'bare_head'], 'capotain_hat');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, headgearStyle, pauldronsTier, nightMode, scale: S });

    const PALETTES = {
        obsidian_inquisitor: {
            coat: '#2A2D36', mantle: '#3A3E4A', waistcoat: '#5E232E', leather: '#4A3122',
            pants: '#25272E', brass: '#D4A24C', silver: '#B8C4D0', skin: '#F2C6AA',
            hair: '#2B2528', plume: '#A82A3A', parchment: '#E8DAC0', flame: '#FF9E2C'
        },
        crimson_templar: {
            coat: '#6E222D', mantle: '#34272B', waistcoat: '#2E313A', leather: '#472D1F',
            pants: '#282528', brass: '#E2B455', silver: '#C4CFD9', skin: '#F4C8AC',
            hair: '#3B2820', plume: '#E6B84C', parchment: '#EFE3CC', flame: '#FFB347'
        },
        ashen_exorcist: {
            coat: '#4A4F5A', mantle: '#2E3440', waistcoat: '#2B4C59', leather: '#3C322C',
            pants: '#292D34', brass: '#C9A86A', silver: '#CED8E2', skin: '#ECC2A8',
            hair: '#5A5F6B', plume: '#2F6FD6', parchment: '#E5DFD0', flame: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.obsidian_inquisitor;
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.24 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        pelvisD: 0.21 * S,
        coatTailLen: 0.46 * S,
        coatTailW: 0.38 * S * buildWidth
    });

    const matSkin = makeMat('mat_inq_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matCoat = makeMat('mat_inq_coat', 'primary_surface', { color: pal.coat, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matMantle = makeMat('mat_inq_mantle', 'cloth_accent', { color: pal.mantle, roughness: 0.78, metalness: 0.03, microKind: 'cloth_fold' });
    const matWaistcoat = makeMat('mat_inq_waistcoat', 'cloth_accent', { color: pal.waistcoat, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_inq_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matPants = makeMat('mat_inq_pants', 'secondary_trim', { color: pal.pants, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_inq_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.30 });
    const matSilver = makeMat('mat_inq_silver', 'metal_hardware', { color: pal.silver, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_inq_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matPlume = makeMat('mat_inq_plume', 'cloth_accent', { color: pal.plume, roughness: 0.74, metalness: 0.02 });
    const matParchment = makeMat('mat_inq_parchment', 'secondary_trim', { color: pal.parchment, roughness: 0.88, metalness: 0.01 });
    const matGlass = makeMat('mat_inq_glass', 'glass_clear', {
        color: '#D8EEF8', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matFlame = makeMat('mat_inq_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.08,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.30,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalSealMat = makeCanvasDecal('decal_inq_seal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#2A2226';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.silver;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.62);
        ctx.lineTo(cx, cy + r * 0.62);
        ctx.moveTo(cx - r * 0.44, cy - r * 0.14);
        ctx.lineTo(cx + r * 0.44, cy - r * 0.14);
        ctx.stroke();
        ctx.fillStyle = flameHex;
        ctx.beginPath();
        ctx.arc(cx, cy - r * 0.14, w * 0.085, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.40 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_inquisitor;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_inq_coat) matByName.mat_inq_coat.color.set(p.coat);
        if (matByName.mat_inq_mantle) matByName.mat_inq_mantle.color.set(p.mantle);
        if (matByName.mat_inq_waistcoat) matByName.mat_inq_waistcoat.color.set(p.waistcoat);
        if (matByName.mat_inq_leather) matByName.mat_inq_leather.color.set(p.leather);
        if (matByName.mat_inq_pants) matByName.mat_inq_pants.color.set(p.pants);
        if (matByName.mat_inq_brass) matByName.mat_inq_brass.color.set(p.brass);
        if (matByName.mat_inq_silver) matByName.mat_inq_silver.color.set(p.silver);
        if (matByName.mat_inq_hair) matByName.mat_inq_hair.color.set(p.hair);
        if (matByName.mat_inq_plume) matByName.mat_inq_plume.color.set(p.plume);
        if (matByName.mat_inq_flame) {
            matByName.mat_inq_flame.color.set(f);
            setDayEmissive(matByName.mat_inq_flame, f, 0.30);
            setNightEmissive(matByName.mat_inq_flame, f, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    // Pelvis & inner waistcoat torso
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.32);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, L.pelvisD), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matPants);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('inq_waistcoat_torso', torsoSpec.makeTorsoGeo(), matWaistcoat));
    trunk.torsoPivot.add(torsoMesh);

    // Waistcoat vertical brass buttons along center front
    for (let i = 0; i < 3; i++) {
        const by = (0.19 + i * 0.075) * S;
        const bp = torsoSpec.evalSurfaceAt(by, 0, 0.006 * S);
        const btn = makeMesh(`waistcoat_btn_${i}`, new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.010 * S, 8), matBrass, false);
        btn.rotation.x = Math.PI * 0.5;
        btn.position.set(bp[0], bp[1], bp[2]);
        trunk.torsoPivot.add(btn);
    }

    // Layer 1: Open-front layered trench coat torso shell
    const coatGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.95, {
        clearance: 0.013 * S, thickness: 0.016 * S, openFrontDeg: 34, lapelFlare: 0.022 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('inq_trench_coat', coatGeo, matCoat)));
    coatGeo.dispose();

    // Double-breasted trench coat buttons on left & right lapels
    for (const sgn of [-1, 1]) {
        for (let i = 0; i < 3; i++) {
            const by = (0.17 + i * 0.08) * S;
            const bp = torsoSpec.evalOuterSurfaceAt(by, sgn * 0.42, 0.002 * S);
            const btn = makeMesh(`coat_btn_${sgn > 0 ? 'l' : 'r'}_${i}`, new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.010 * S, 8), matBrass, false);
            btn.rotation.set(Math.PI * 0.5, sgn * 0.38, 0);
            btn.position.set(bp[0], bp[1], bp[2]);
            trunk.torsoPivot.add(btn);
        }
    }

    // Layer 2: Upper storm-flap weather capelet mantle (mounted on upperTorsoHost)
    const mantleGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.58, L.torsoH * 0.96, {
        clearance: 0.011 * S, thickness: 0.015 * S, openFrontDeg: 52, lapelFlare: 0.016 * S, hemFlare: 0.024 * S
    });
    const mantleMesh = markNamedPart(makeMesh('inq_storm_mantle', mantleGeo, matMantle));
    mantleMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(mantleMesh);
    mantleGeo.dispose();

    // Mantle throat chain & silver clasps
    const claspLPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.86, 0.44, 0.004 * S);
    const claspRPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.86, -0.44, 0.004 * S);
    for (const [idx, cp] of [claspLPos, claspRPos].entries()) {
        const clasp = makeMesh(`mantle_clasp_${idx === 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, 0.032 * S, 0.016 * S, 0.006 * S, 2, 2.4), matSilver, false);
        clasp.position.set(cp[0], trunk.toUpperTorsoY(cp[1]), cp[2]);
        trunk.upperTorsoHost.add(clasp);
    }
    const chainMid = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.80, 0, 0.008 * S);
    const chainGeo = makeTaperedTube([
        [claspLPos[0], trunk.toUpperTorsoY(claspLPos[1]), claspLPos[2]],
        [chainMid[0], trunk.toUpperTorsoY(chainMid[1]), chainMid[2]],
        [claspRPos[0], trunk.toUpperTorsoY(claspRPos[1]), claspRPos[2]]
    ], 0.007 * S, 12, 6);
    trunk.upperTorsoHost.add(makeMesh('mantle_chain', chainGeo, matSilver, false));
    chainGeo.dispose();

    // Layer 3: Heavy cinched trench belt over outer garments
    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('inq_cinch_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.003 * S);
    const buckleFrame = makeMesh('inq_belt_buckle', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.058 * S, 0.022 * S, 0.008 * S, 2, 2.4), 0.12), matBrass, false);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);

    const buckleCore = makeMesh('inq_belt_pin', makeRoundedBox(0.036 * S, 0.028 * S, 0.026 * S, 0.005 * S, 2, 2.4), matSilver, false);
    buckleCore.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.003 * S);
    trunk.torsoPivot.add(buckleCore);

    // Hero Asymmetry 1: Diagonal silver-stake bandolier across chest
    const bStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.88, 0.006 * S);
    const bEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.05, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, bStart, bEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.044 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('inq_bandolier_strap', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const t = 0.28 + i * 0.22;
        const vy = L.torsoH * (0.78 - t * 0.46);
        const vang = (0.48 - t * 0.95);
        const vp = torsoSpec.evalOuterSurfaceAt(vy, vang, 0.020 * S);
        const stakeGroup = makeGroup(`silver_stake_${i}`);
        stakeGroup.position.set(vp[0], vp[1], vp[2]);
        stakeGroup.rotation.set(0.12, vang * 0.75, -0.52);
        const stakeGeo = makeLatheProfile([
            [0, -0.055 * S], [0.003 * S, -0.035 * S], [0.009 * S, 0.020 * S],
            [0.012 * S, 0.028 * S], [0.012 * S, 0.048 * S], [0, 0.052 * S]
        ], 10);
        stakeGroup.add(makeMesh(`silver_stake_tip_${i}`, stakeGeo, matSilver, false));
        stakeGeo.dispose();
        const loop = makeMesh(`stake_loop_${i}`, makeRoundedBox(0.028 * S, 0.018 * S, 0.024 * S, 0.004 * S, 2, 2.2), matBrass, false);
        loop.position.set(0, 0.012 * S, -0.004 * S);
        stakeGroup.add(loop);
        trunk.torsoPivot.add(stakeGroup);
    }

    // Back-3/4 Focal Anchor: Sanctified inquisitor back crest medallion + twin back cinch straps
    const backCrestPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, Math.PI, 0.005 * S);
    const backCrestGeo = makeLatheProfile([
        [0, -0.012 * S], [0.068 * S, -0.012 * S], [0.072 * S, 0.004 * S],
        [0.062 * S, 0.014 * S], [0, 0.014 * S]
    ], 16);
    const backCrest = markNamedPart(makeMesh('inq_back_seal_plate', bakeConvexEdgeHighlight(backCrestGeo, 0.10), matBrass));
    backCrest.rotation.x = -Math.PI * 0.5;
    backCrest.position.set(backCrestPos[0], trunk.toUpperTorsoY(backCrestPos[1]), backCrestPos[2]);
    trunk.upperTorsoHost.add(backCrest);
    backCrestGeo.dispose();

    mountSurfaceDecal('decal_back_inquisitor_seal', backCrest, decalSealMat, [0.108 * S, 0.108 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: backCrest
    });

    const backBeltPos = torsoSpec.evalOuterSurfaceAt(0.10 * S, Math.PI, 0.004 * S);
    const backCinch = makeMesh('inq_back_cinch', makeRoundedBox(0.14 * S, 0.044 * S, 0.020 * S, 0.007 * S, 2, 2.4), matLeather, false);
    backCinch.position.set(backBeltPos[0], backBeltPos[1], backBeltPos[2]);
    trunk.torsoPivot.add(backCinch);
    for (const sgn of [-1, 1]) {
        const stud = makeMesh(`back_cinch_stud_${sgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.012 * S, 8), matBrass, false);
        stud.rotation.x = Math.PI * 0.5;
        stud.position.set(sgn * 0.052 * S, backBeltPos[1], backBeltPos[2] - 0.008 * S);
        trunk.torsoPivot.add(stud);
    }

    // High upturned Gothic storm collar sculpted around neck_column
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGroup = makeGroup('inq_high_collar');
    collarGroup.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.005 * S), 0);
    const collarBackGeo = makeCurvedPatch(0.18 * S, 0.115 * S, 0.016 * S, -7.2 / Math.max(0.05, S), 0.6, { segX: 10, segY: 4, oval: 0.25 });
    const collarBack = makeMesh('collar_back_wall', collarBackGeo, matCoat);
    collarBack.position.set(0, 0.048 * S, -0.072 * S);
    collarBack.rotation.x = -0.18;
    collarGroup.add(collarBack);
    collarBackGeo.dispose();

    for (const sgn of [-1, 1]) {
        const wingGeo = makeCurvedPatch(0.11 * S, 0.105 * S, 0.015 * S, -4.5 / Math.max(0.05, S), 0.5, { segX: 6, segY: 4, oval: 0.2 });
        const wing = makeMesh(`collar_wing_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matMantle);
        wing.position.set(sgn * 0.088 * S, 0.042 * S, 0.005 * S);
        wing.rotation.set(-0.14, sgn * 1.18, -sgn * 0.16);
        collarGroup.add(wing);
        wingGeo.dispose();
    }
    trunk.upperTorsoHost.add(collarGroup);

    // Articulated split trench coattails (skinned back panel + sculpted side flanks)
    const coattailPivot = makeBonePivot('coattail_pivot', trunk.hipsPivot, [0, 0.045 * S, -(L.pelvisD * 0.5 + 0.016 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 42], y: [-18, 18], z: [-18, 18] }
    });
    const backTailGeo = makeSubdividedSheet(L.coatTailW, L.coatTailLen, 0.014 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.82, bottomWidthRatio: 1.30,
        curveZ: -0.055 * S, wrapCurvX: 1.35, pleatAmp: 0.010 * S, pleatCount: 3, centered: false
    });
    const backTailRig = bindAutoSkinByAxis('inq_coattail_back', backTailGeo, matCoat, {
        boneCount: 3, bonePrefix: 'coattail', axis: 'y', invert: true, pinRoot: true, parent: coattailPivot
    });
    backTailGeo.dispose();
    for (let i = 0; i < backTailRig.bones.length; i++) {
        registerJoint(backTailRig.bones[i], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-15, 38], y: [-18, 18], z: [-18, 18] }
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const flankGeo = makeCurvedPatch(0.18 * S, 0.36 * S, 0.014 * S, 4.2 / Math.max(0.05, S), 0.35, { segX: 6, segY: 6, oval: 0.25 });
        const flank = makeMesh(`coattail_flank_${side}`, flankGeo, matCoat);
        flank.position.set(sgn * (pelvisW * 0.52 + 0.014 * S), -0.14 * S, 0.012 * S);
        flank.rotation.set(0.06, sgn * Math.PI * 0.44, sgn * 0.14);
        trunk.hipsPivot.add(flank);
        flankGeo.dispose();

        const trimBar = makeMesh(`coattail_trim_${side}`, makeRoundedBox(0.016 * S, 0.32 * S, 0.022 * S, 0.004 * S, 2, 2.2), matLeather, false);
        trimBar.position.set(sgn * (pelvisW * 0.48 + 0.026 * S), -0.13 * S, 0.095 * S);
        trimBar.rotation.set(0.06, sgn * 0.28, sgn * 0.12);
        trunk.hipsPivot.add(trimBar);
    }

    // Hero Asymmetry 2: Left hip sanctified reliquary lantern (core_pivot) & Right hip ammo pouch
    const lanternPivot = mountPivotAtLocal('core_pivot', trunk.hipsPivot, [pelvisW * 0.56 + 0.026 * S, 0.04 * S, 0.035 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 20], z: [-18, 18] }
    });
    const lanternCapGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.024 * S, 0.022 * S], [0.012 * S, 0.038 * S], [0, 0.042 * S]
    ], 10);
    const lanternCap = makeMesh('reliquary_cap', lanternCapGeo, matBrass, false);
    lanternCap.position.set(0, -0.042 * S, 0);
    lanternPivot.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternBase = makeMesh('reliquary_base', makeRoundedBox(0.050 * S, 0.018 * S, 0.050 * S, 0.005 * S, 2, 2.2), matBrass, false);
    lanternBase.position.set(0, -0.118 * S, 0);
    lanternPivot.add(lanternBase);

    const lanternGlass = makeMesh('reliquary_glass', new THREE.CylinderGeometry(0.022 * S, 0.020 * S, 0.064 * S, 10), matGlass, false);
    lanternGlass.position.set(0, -0.078 * S, 0);
    lanternPivot.add(lanternGlass);

    const flameCoreGeo = makeLatheProfile([
        [0, -0.020 * S], [0.012 * S, -0.010 * S], [0.011 * S, 0.006 * S], [0.004 * S, 0.022 * S], [0, 0.028 * S]
    ], 10);
    const flameCore = markNamedPart(makeMesh('reliquary_flame_core', flameCoreGeo, matFlame, false));
    flameCore.position.set(0, -0.078 * S, 0);
    lanternPivot.add(flameCore);
    flameCoreGeo.dispose();

    const pouchR = markNamedPart(makeMesh('hip_ammo_pouch_r', makeRoundedBox(0.062 * S, 0.088 * S, 0.082 * S, 0.014 * S, 2, 2.4), matLeather));
    pouchR.position.set(-(pelvisW * 0.54 + 0.024 * S), 0.01 * S, 0.02 * S);
    trunk.hipsPivot.add(pouchR);
    const pouchClasp = makeMesh('hip_pouch_clasp_r', makeRoundedBox(0.018 * S, 0.024 * S, 0.022 * S, 0.004 * S, 2, 2.2), matSilver, false);
    pouchClasp.position.set(-(pelvisW * 0.54 + 0.056 * S), 0.015 * S, 0.02 * S);
    trunk.hipsPivot.add(pouchClasp);

    // Head, stylized eyes, stoic features, hair & headgear variants
    const headMesh = markNamedPart(makeMesh('inq_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.062 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: flameHex, pupilShape: 'round',
            highlightStyle: 'single', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
    });

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        underHelmet: headgearStyle !== 'bare_head', hasAhoge: false
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'capotain_hat') {
        const hatGroup = makeOffsetGroup(trunk.headPivot, 'capotain_hat_offset', { rot: [-0.07, 0.04, -0.09], pos: [0, L.headH * 0.77, -0.008 * S] });
        const brimGeo = makeLatheProfile([
            [0, -0.014 * S], [0.18 * S, -0.014 * S], [0.27 * S, -0.004 * S],
            [0.34 * S, 0.022 * S], [0.345 * S, 0.036 * S], [0.26 * S, 0.016 * S],
            [0.195 * S, 0.012 * S], [0, 0.012 * S]
        ], 24, [1.0, 1.0, 1.06]);
        hatGroup.add(markNamedPart(makeMesh('capotain_brim', brimGeo, matCoat)));
        brimGeo.dispose();

        const crownGeo = makeLatheProfile([
            [0, 0.004 * S], [0.195 * S, 0.004 * S], [0.186 * S, 0.065 * S],
            [0.165 * S, 0.165 * S], [0.148 * S, 0.245 * S], [0.132 * S, 0.262 * S], [0, 0.262 * S]
        ], 20, [1.0, 1.0, 1.04]);
        hatGroup.add(markNamedPart(makeMesh('capotain_crown', crownGeo, matCoat)));
        crownGeo.dispose();

        const bandGeo = makeLatheProfile([
            [0, 0.012 * S], [0.198 * S, 0.012 * S], [0.194 * S, 0.068 * S], [0, 0.068 * S]
        ], 20, [1.0, 1.0, 1.04]);
        hatGroup.add(makeMesh('capotain_band', bandGeo, matLeather, false));
        bandGeo.dispose();

        const hatBuckle = makeMesh('capotain_buckle', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.022 * S, 0.008 * S, 2, 2.4), 0.14), matBrass, false);
        hatBuckle.position.set(0, 0.044 * S, 0.198 * S);
        hatGroup.add(hatBuckle);

        const plumeGeo = makeFeatherGeo(0.24 * S, 0.056 * S, 0.012 * S, { side: 'l', droop: 0.06 * S, curveX: 0.03 * S, style: 'avian_organic' });
        const plumeMesh = makeMesh('capotain_plume', plumeGeo, matPlume);
        plumeMesh.position.set(0.175 * S, 0.055 * S, 0.02 * S);
        plumeMesh.rotation.set(-0.92, 0.35, -0.45);
        hatGroup.add(plumeMesh);
        plumeGeo.dispose();
    } else if (headgearStyle === 'inquisitor_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'assassin_cowl', expand: 1.08, browPeak: 0.032 * S, browOverhang: 0.028 * S,
            faceOpenHalfWDeg: 56, neckDrapeDrop: 0.05 * S
        });
        const hoodMesh = markNamedPart(makeMesh('inq_cowl_hood', hoodGeo, matCoat));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const browPin = makeMesh('hood_brow_clasp', makeRoundedBox(0.036 * S, 0.026 * S, 0.018 * S, 0.005 * S, 2, 2.2), matSilver, false);
        browPin.position.set(0, L.headH * 0.89, L.headRz * 1.05);
        trunk.headPivot.add(browPin);
    }

    // Skinned arms, flared trench cuffs, pauldrons & gloved mitten hands
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCoat, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`gauntlet_cuff_${side}`, cuffGeo, matLeather));
        cuffGeo.dispose();

        const cuffBuckle = makeMesh(`cuff_buckle_${side}`, makeRoundedBox(0.018 * S, 0.024 * S, 0.022 * S, 0.004 * S, 2, 2.2), matBrass, false);
        cuffBuckle.position.set(sgn * 0.056 * S, -L.lowerArmLen * 0.56, 0);
        arm.lowerAttachFrame.add(cuffBuckle);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.020 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matSilver));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRim = makeMesh(`pauldron_stud_${side}`, makeRoundedBox(0.024 * S, 0.016 * S, 0.028 * S, 0.005 * S, 2, 2.2), matBrass, false);
            pRim.position.set(sgn * (pW * 0.42), 0.036 * S, 0.028 * S);
            pPivot.add(pRim);

            if (pauldronsTier >= 3) {
                const upperGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.78, 0.095 * S, 0.018 * S, 2.6 / Math.max(0.05, pW), 1.2 / Math.max(0.05, 0.10 * S), { oval: 0.68 }), 0.12);
                const upperMesh = makeMesh(`pauldron_flange_${side}`, upperGeo, matBrass);
                upperMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.24);
                upperMesh.position.set(sgn * (pW * 0.18), 0.052 * S, 0);
                pPivot.add(upperMesh);
                upperGeo.dispose();

                if (side === 'l') {
                    const sealWax = makeMesh('purity_seal_wax', new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.010 * S, 10), matPlume, false);
                    sealWax.rotation.x = Math.PI * 0.5;
                    sealWax.position.set(pW * 0.46, 0.018 * S, 0.054 * S);
                    pPivot.add(sealWax);
                    const sealRibbon = makeMesh('purity_seal_scroll', makeRoundedBox(0.022 * S, 0.095 * S, 0.006 * S, 0.002 * S, 2, 2.2), matParchment, false);
                    sealRibbon.position.set(pW * 0.46, -0.032 * S, 0.056 * S);
                    sealRibbon.rotation.z = 0.08;
                    pPivot.add(sealRibbon);
                }
            }
        }
    }

    // Skinned legs, knee cuffs & tall buckled witch-hunter boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matPants, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeCuffGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.04, yEndFrac: 0.46, clearance: 0.013 * S, flareTop: 0.012 * S, flareBot: 0.004 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`boot_knee_cuff_${side}`, kneeCuffGeo, matLeather));
        kneeCuffGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matPants, hardware: matSilver
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Standard & role-specific blind-plug sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_holster_r', trunk.hipsPivot, [-(pelvisW * 0.56 + 0.03 * S), -0.02 * S, 0.02 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['weapon_ranged', 'weapon_melee']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.56 + 0.025 * S, 0.02 * S, 0.04 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });

    addAutoCollider(animGroup, { name: 'col_inquisitor_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.upperLegLen + L.lowerLegLen + L.soleH).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}