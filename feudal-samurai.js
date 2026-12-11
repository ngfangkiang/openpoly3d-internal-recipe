// Asset: feudal_samurai | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Direction: vinyl_chibi
// Features: Kabuto + Crescent Maedate, Do-Maru Lamellar Cuirass, O-Sode Pauldrons, Kusazuri Tassets, Agemaki Back Bow, Hip Saya

export const meta = {
    id: 'feudal_samurai',
    name: 'Feudal Samurai Warrior',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'samurai', 'paladin', 'knight', 'feudal_japan', 'vinyl_chibi'],
    region: ['feudal_japan'],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_shogun', options: ['crimson_shogun', 'midnight_ronin', 'ivory_kensei'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.92, max: 1.24, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'kabuto_crescent', options: ['kabuto_crescent', 'kabuto_masked', 'topknot_bare'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Shogun',
            values: { colorway: 'crimson_shogun', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'kabuto_crescent', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Agile Ronin',
            values: { colorway: 'midnight_ronin', accentColor: '', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'topknot_bare', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Daimyo',
            values: { colorway: 'crimson_shogun', accentColor: '#FF9E2C', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'kabuto_masked', nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Spirit Blade',
            values: { colorway: 'midnight_ronin', accentColor: '#00E5FF', buildWidth: 1.08, pauldronsTier: 3, headgearStyle: 'kabuto_masked', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Ivory Kensei',
            values: { colorway: 'ivory_kensei', accentColor: '#C93B4B', buildWidth: 1.00, pauldronsTier: 2, headgearStyle: 'topknot_bare', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['samurai_katana_blade', 'samurai_sashimono_banner', 'feudal_torii_gate', 'wooden_armor_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, makeHelmetShell, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_shogun', 'midnight_ronin', 'ivory_kensei'], 'crimson_shogun');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.92, 1.24, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['kabuto_crescent', 'kabuto_masked', 'topknot_bare'], 'kabuto_crescent');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crimson_shogun: {
            lacquer: '#B82E3B', kimono: '#273248', leather: '#473124', brass: '#D9A74A',
            steel: '#444C58', skin: '#F4C6A8', hair: '#262A34', cord: '#C93B4B', gem: '#FF9E2C'
        },
        midnight_ronin: {
            lacquer: '#2C3547', kimono: '#1F2430', leather: '#3B2B22', brass: '#C7A258',
            steel: '#5A6576', skin: '#F0C0A0', hair: '#232732', cord: '#2F6FD6', gem: '#00E5FF'
        },
        ivory_kensei: {
            lacquer: '#E6DEC8', kimono: '#2E435A', leather: '#5A3A22', brass: '#D4A24C',
            steel: '#4A525E', skin: '#F5C9AC', hair: '#2A2C36', cord: '#B82E3B', gem: '#3FB950'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_shogun;
    const gemHex = resolveHex(accentColor, pal.gem);
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const hasKabuto = headgearStyle !== 'topknot_bare';
    const hasMenpo = headgearStyle === 'kabuto_masked';

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.345 * S * buildWidth,
        torsoD: 0.245 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.455 * S,
        shoulderLocalY: 0.372 * S,
        shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.096 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rEye: 0.064 * 0.42 * S,
        rNeckTop: 0.056 * S,
        rNeckBot: 0.063 * S,
        rMedallion: 0.036 * S
    });

    const matSkin = makeMat('mat_samurai_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_samurai_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matKimono = makeMat('mat_samurai_kimono', 'cloth_accent', { color: pal.kimono, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matCord = makeMat('mat_samurai_cord', 'cloth_accent', { color: pal.cord, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matLacquer = makeMat('mat_samurai_lacquer', 'primary_surface', {
        color: pal.lacquer, roughness: 0.34, metalness: 0.14, clearcoat: 0.42, clearcoatRoughness: 0.24
    });
    const matLeather = makeMat('mat_samurai_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_samurai_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matSteel = makeMat('mat_samurai_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matHair = makeMat('mat_samurai_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matEmblem = makeMat('mat_samurai_emblem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.24,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.24,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matKamonDecal = makeCanvasDecal('mat_samurai_kamon', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#241B1E';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.brass;
        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3 - Math.PI * 0.5;
            const px = cx + Math.cos(ang) * r * 0.36;
            const py = cy + Math.sin(ang) * r * 0.36;
            ctx.beginPath();
            ctx.arc(px, py, r * 0.22, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = '#241B1E';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_shogun;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_samurai_lacquer) matByName.mat_samurai_lacquer.color.set(p.lacquer);
        if (matByName.mat_samurai_kimono) matByName.mat_samurai_kimono.color.set(p.kimono);
        if (matByName.mat_samurai_cord) matByName.mat_samurai_cord.color.set(p.cord);
        if (matByName.mat_samurai_leather) matByName.mat_samurai_leather.color.set(p.leather);
        if (matByName.mat_samurai_brass) matByName.mat_samurai_brass.color.set(p.brass);
        if (matByName.mat_samurai_steel) matByName.mat_samurai_steel.color.set(p.steel);
        if (matByName.mat_samurai_emblem) {
            matByName.mat_samurai_emblem.color.set(g);
            setDayEmissive(matByName.mat_samurai_emblem, g, 0.24);
            setNightEmissive(matByName.mat_samurai_emblem, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matKimono);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const tassetConfigs = [
        { name: 'kusazuri_front_l', x: 0.075 * S * buildWidth, z: pelvisD * 0.52, rotY: 0.18, rotX: -0.14, w: 0.115 * S * buildWidth },
        { name: 'kusazuri_front_r', x: -0.075 * S * buildWidth, z: pelvisD * 0.52, rotY: -0.18, rotX: -0.14, w: 0.115 * S * buildWidth },
        { name: 'kusazuri_side_l', x: pelvisW * 0.51, z: 0, rotY: Math.PI * 0.5, rotX: -0.16, w: 0.125 * S },
        { name: 'kusazuri_side_r', x: -pelvisW * 0.51, z: 0, rotY: -Math.PI * 0.5, rotX: -0.16, w: 0.125 * S },
        { name: 'kusazuri_back', x: 0, z: -pelvisD * 0.52, rotY: Math.PI, rotX: -0.15, w: 0.175 * S * buildWidth }
    ];
    for (const tc of tassetConfigs) {
        const tGeo = bakeConvexEdgeHighlight(makeCurvedPatch(tc.w, 0.17 * S, 0.018 * S, 1.8 / Math.max(0.06, tc.w), 0.7 / Math.max(0.06, 0.17 * S), { oval: 0.18 }), 0.10);
        const tMesh = makeMesh(tc.name, tGeo, matLacquer);
        tMesh.position.set(tc.x, -0.025 * S, tc.z);
        tMesh.rotation.set(tc.rotX, tc.rotY, 0);
        trunk.hipsPivot.add(tMesh);
        tGeo.dispose();

        const trimGeo = makeRoundedBox(tc.w * 0.94, 0.022 * S, 0.024 * S, 0.006 * S, 2, 2.4);
        const trimMesh = makeMesh(`${tc.name}_trim`, trimGeo, matBrass, false);
        trimMesh.position.set(0, -0.072 * S, 0.004 * S);
        tMesh.add(trimMesh);
        trimGeo.dispose();
    }

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matKimono));
    trunk.torsoPivot.add(torsoMesh);

    const kimonoGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.012 * S, thickness: 0.014 * S, openFrontDeg: 26, lapelFlare: 0.012 * S, hemFlare: 0.020 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('samurai_kimono_under', kimonoGeo, matKimono)));
    kimonoGeo.dispose();

    const doGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.34, L.torsoH * 0.92, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.020 * S
    });
    const doCuirass = markNamedPart(makeMesh('samurai_do_cuirass', doGeo, matLacquer));
    doCuirass.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(doCuirass);
    doGeo.dispose();

    for (const [idx, yFrac] of [0.48, 0.68].entries()) {
        const ribY = L.torsoH * yFrac;
        const ribGeo = makeConformedGarmentShell(torsoSpec, ribY - 0.014 * S, ribY + 0.014 * S, {
            isTrimBand: true, thickness: 0.010 * S
        });
        const ribMesh = markNamedPart(makeMesh(`samurai_lamellar_rib_${idx + 1}`, ribGeo, matBrass));
        ribMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
        trunk.upperTorsoHost.add(ribMesh);
        ribGeo.dispose();
    }

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('samurai_obi_belt', beltGeo, matCord)));
    beltGeo.dispose();

    const obiFrontPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.008 * S);
    const obiKnotFrontGeo = makeRoundedBox(0.068 * S, 0.056 * S, 0.036 * S, 0.014 * S, 2, 2.5);
    const obiKnotFront = makeMesh('samurai_obi_knot_front', obiKnotFrontGeo, matCord);
    obiKnotFront.position.set(obiFrontPos[0], obiFrontPos[1], obiFrontPos[2]);
    trunk.torsoPivot.add(obiKnotFront);
    obiKnotFrontGeo.dispose();

    const obiBackPos = torsoSpec.evalOuterSurfaceAt(0.10 * S, Math.PI, 0.014 * S);
    const obiBowGeo = makeRoundedBox(0.14 * S, 0.072 * S, 0.044 * S, 0.018 * S, 2, 2.4);
    const obiBowBack = makeMesh('samurai_obi_bow_back', obiBowGeo, matCord);
    obiBowBack.position.set(obiBackPos[0], obiBackPos[1], obiBackPos[2]);
    trunk.torsoPivot.add(obiBowBack);
    obiBowGeo.dispose();

    const chestMedallionPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.78, 0, 0.008 * S);
    const medallionGeo = makeLatheProfile([
        [0, 0], [L.rMedallion, 0], [L.rMedallion * 1.04, 0.008 * S],
        [L.rMedallion * 0.92, 0.016 * S], [0, 0.016 * S]
    ], 18);
    const medallion = makeMesh('samurai_chest_medallion', medallionGeo, matBrass);
    medallion.rotation.x = Math.PI * 0.5;
    medallion.position.set(chestMedallionPos[0], trunk.toUpperTorsoY(chestMedallionPos[1]), chestMedallionPos[2] - 0.004 * S);
    trunk.upperTorsoHost.add(medallion);
    medallionGeo.dispose();

    mountSurfaceDecal('samurai_chest_kamon_decal', medallion, matKamonDecal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [
        chestMedallionPos[0], trunk.toUpperTorsoY(L.torsoH * 0.58), chestMedallionPos[2] + 0.008 * S
    ], { role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] } });
    const spiritBeadGeo = makeRoundedBox(0.032 * S, 0.032 * S, 0.022 * S, 0.012 * S, 2, 2.6);
    corePivot.add(makeMesh('samurai_spirit_bead', spiritBeadGeo, matEmblem, false));
    spiritBeadGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.62, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.15, 0.006 * S);
    const tasukiGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.010 * S, strapWidth: 0.030 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    const tasukiMesh = markNamedPart(makeMesh('samurai_tasuki_strap', tasukiGeo, matLeather));
    tasukiMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(tasukiMesh);
    tasukiGeo.dispose();

    const inroPos = torsoSpec.evalOuterSurfaceAt(0.06 * S, -Math.PI * 0.56, 0.024 * S);
    const inroGeo = makeRoundedBox(0.044 * S, 0.072 * S, 0.034 * S, 0.012 * S, 2, 2.4);
    const inroPouch = makeMesh('samurai_inro_pouch', inroGeo, matLacquer);
    inroPouch.position.set(inroPos[0], inroPos[1] - 0.02 * S, inroPos[2]);
    inroPouch.rotation.z = -0.12;
    trunk.torsoPivot.add(inroPouch);
    inroGeo.dispose();

    const inroCordGeo = makeRoundedBox(0.048 * S, 0.012 * S, 0.038 * S, 0.004 * S, 2, 2.4);
    inroPouch.add(makeMesh('samurai_inro_band', inroCordGeo, matBrass, false));
    inroCordGeo.dispose();

    const sayaGroup = markNamedPart(makeMesh('samurai_hip_saya', makeTaperedTube([
        [0, 0, -0.22 * S], [0, -0.01 * S, 0.04 * S], [0, 0.02 * S, 0.28 * S]
    ], [0.020 * S, 0.022 * S, 0.021 * S], 12, 10, { profile: 'ribbon', aspect: 1.55, normalHint: [0, 1, 0] }), matLacquer));
    sayaGroup.position.set(pelvisW * 0.56, 0.04 * S, -0.02 * S);
    sayaGroup.rotation.set(0.24, 0.14, 0.10);
    trunk.hipsPivot.add(sayaGroup);

    const sayaCapGeo = makeRoundedBox(0.028 * S, 0.042 * S, 0.038 * S, 0.008 * S, 2, 2.4);
    const sayaCap = makeMesh('samurai_saya_kojiri', sayaCapGeo, matBrass, false);
    sayaCap.position.set(0, 0, -0.225 * S);
    sayaGroup.add(sayaCap);
    sayaCapGeo.dispose();

    const agemakiPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.70, Math.PI, 0.016 * S);
    const agemakiCenterGeo = makeRoundedBox(0.048 * S, 0.048 * S, 0.028 * S, 0.012 * S, 2, 2.5);
    const agemakiCenter = markNamedPart(makeMesh('samurai_agemaki_knot', agemakiCenterGeo, matCord));
    agemakiCenter.position.set(agemakiPos[0], trunk.toUpperTorsoY(agemakiPos[1]), agemakiPos[2]);
    trunk.upperTorsoHost.add(agemakiCenter);
    agemakiCenterGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const loopGeo = makeTaperedTube([
            [0, 0, 0], [sgn * 0.062 * S, 0.024 * S, -0.018 * S],
            [sgn * 0.082 * S, -0.012 * S, -0.024 * S], [0, -0.010 * S, 0]
        ], [0.012 * S, 0.015 * S, 0.014 * S, 0.011 * S], 10, 8);
        agemakiCenter.add(makeMesh(`samurai_agemaki_loop_${side}`, loopGeo, matCord));
        loopGeo.dispose();

        const tasselGeo = makeTaperedTube([
            [sgn * 0.022 * S, -0.012 * S, -0.006 * S],
            [sgn * 0.036 * S, -0.088 * S, -0.018 * S],
            [sgn * 0.042 * S, -0.155 * S, -0.026 * S]
        ], [0.010 * S, 0.013 * S, 0.016 * S], 8, 8);
        agemakiCenter.add(makeMesh(`samurai_agemaki_tassel_${side}`, tasselGeo, matBrass, false));
        tasselGeo.dispose();
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(L.rNeckTop, L.rNeckBot, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const nodowaGeo = makeLatheProfile([
        [0.060 * S, -0.024 * S], [0.084 * S, -0.020 * S], [0.090 * S, 0.004 * S],
        [0.078 * S, 0.026 * S], [0.060 * S, 0.022 * S], [0.060 * S, -0.024 * S]
    ], 18);
    const nodowaCollar = makeMesh('samurai_nodowa_collar', nodowaGeo, matLacquer);
    nodowaCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.006 * S), 0.006 * S);
    trunk.upperTorsoHost.add(nodowaCollar);
    nodowaGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: gemHex, highlightStyle: 'anime_dual', showLash: true, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22 });

        const blushGeo = makeRoundedBox(0.032 * S, 0.016 * S, 0.008 * S, 0.006 * S, 2, 2.4);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.0015 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: 'stoic_line'
    });

    const hair = buildStylizedHairstyle(L.headH, 'topknot', matHair, {
        underHelmet: hasKabuto, claspMat: matBrass
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (hasKabuto) {
        const helmCfg = {
            style: 'combat_helm',
            expand: 1.07,
            crownExpand: 1.09,
            sideExpand: 1.08,
            backExpand: 1.10,
            wallThick: 0.018 * S,
            faceOpenHalfWDeg: 56,
            faceTopElevDeg: 22,
            faceBotElevDeg: -32,
            browPeak: 0.06,
            browOverhang: 0.05,
            napeFlare: 0.14
        };
        const kabutoGeo = makeHelmetShell(L.headH, helmCfg);
        const kabutoMesh = markNamedPart(makeMesh('samurai_kabuto_bowl', kabutoGeo, matLacquer));
        kabutoMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(kabutoMesh);
        kabutoGeo.dispose();

        const crownStudGeo = makeLatheProfile([
            [0, 0], [0.038 * S, 0], [0.032 * S, 0.016 * S], [0.018 * S, 0.026 * S], [0, 0.028 * S]
        ], 14);
        const crownStud = makeMesh('samurai_kabuto_tehen', crownStudGeo, matBrass);
        crownStud.position.set(0, L.headH * 0.99, -0.012 * S);
        trunk.headPivot.add(crownStud);
        crownStudGeo.dispose();

        const maedateMountGeo = makeRoundedBox(0.056 * S, 0.048 * S, 0.034 * S, 0.012 * S, 2, 2.4);
        const maedateMount = makeMesh('samurai_maedate_base', maedateMountGeo, matBrass);
        maedateMount.position.set(0, L.headH * 0.78, L.headRz * 1.12);
        trunk.headPivot.add(maedateMount);
        maedateMountGeo.dispose();

        const crestGemGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.018 * S, 0.008 * S, 2, 2.5);
        const crestGem = makeMesh('samurai_maedate_gem', crestGemGeo, matEmblem, false);
        crestGem.position.set(0, 0, 0.014 * S);
        maedateMount.add(crestGem);
        crestGemGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const hornGeo = makeTaperedTube([
                [sgn * 0.018 * S, 0.004 * S, 0.004 * S],
                [sgn * 0.105 * S, 0.042 * S, 0.016 * S],
                [sgn * 0.175 * S, 0.128 * S, 0.012 * S],
                [sgn * 0.145 * S, 0.215 * S, -0.004 * S]
            ], [0.018 * S, 0.022 * S, 0.016 * S, 0.004 * S], 14, 8, {
                profile: 'blade_lock', aspect: 1.65, widthHint: [0, 0, 1]
            });
            maedateMount.add(makeMesh(`samurai_maedate_horn_${side}`, hornGeo, matBrass));
            hornGeo.dispose();

            const fukiGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.075 * S, 0.095 * S, 0.016 * S, 2.6 / Math.max(0.04, 0.075 * S), 1.0 / Math.max(0.04, 0.095 * S), { oval: 0.35 }), 0.10);
            const fukiMesh = makeMesh(`samurai_kabuto_fukigaeshi_${side}`, fukiGeo, matLacquer);
            fukiMesh.position.set(sgn * (L.headRx * 1.08), L.headH * 0.56, L.headRz * 0.42);
            fukiMesh.rotation.set(0.08, sgn * 1.18, -sgn * 0.18);
            trunk.headPivot.add(fukiMesh);
            fukiGeo.dispose();
        }

        for (let t = 0; t < 2; t++) {
            const wShikoro = (0.38 + t * 0.04) * S;
            const shGeo = bakeConvexEdgeHighlight(makeCurvedPatch(wShikoro, 0.068 * S, 0.015 * S, 2.4 / Math.max(0.1, wShikoro), 0.5 / Math.max(0.04, 0.068 * S), { oval: 0.12 }), 0.08);
            const shMesh = makeMesh(`samurai_kabuto_shikoro_${t + 1}`, shGeo, t === 0 ? matLacquer : matSteel);
            shMesh.position.set(0, L.headH * (0.29 - t * 0.055), -L.headRz * (0.98 + t * 0.12));
            shMesh.rotation.set(-0.24, Math.PI, 0);
            trunk.headPivot.add(shMesh);
            shGeo.dispose();
        }

        if (hasMenpo) {
            const menpoGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.195 * S, 0.115 * S, 0.016 * S, 4.2 / Math.max(0.08, 0.195 * S), 1.8 / Math.max(0.06, 0.115 * S), { oval: 0.52 }), 0.12);
            const menpoMesh = markNamedPart(makeMesh('samurai_menpo_mask', menpoGeo, matSteel));
            menpoMesh.position.set(0, L.headH * 0.25, L.headRz * 0.96);
            menpoMesh.rotation.x = 0.14;
            trunk.headPivot.add(menpoMesh);
            menpoGeo.dispose();

            const fangBarGeo = makeRoundedBox(0.082 * S, 0.018 * S, 0.016 * S, 0.006 * S, 2, 2.4);
            const fangBar = makeMesh('samurai_menpo_mouthbar', fangBarGeo, matBrass, false);
            fangBar.position.set(0, -0.012 * S, 0.014 * S);
            menpoMesh.add(fangBar);
            fangBarGeo.dispose();
        }
    }

    const legLimitScale = Math.max(0.70, roleProfile.limitsScale);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matKimono, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const upperSleeveGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.22, yEndFrac: 0.88, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.010 * S
        });
        arm.upperAttachFrame.add(makeMesh(`kote_upper_${side}`, upperSleeveGeo, matSteel));
        upperSleeveGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.88, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`kote_bracer_${side}`, bracerGeo, matLacquer));
        bracerGeo.dispose();

        const bracerTrimGeo = makeRoundedBox(0.036 * S, 0.115 * S, 0.022 * S, 0.007 * S, 2, 2.4);
        const bracerTrim = makeMesh(`kote_plate_${side}`, bracerTrimGeo, matBrass, false);
        bracerTrim.position.set(sgn * 0.044 * S, -L.lowerArmLen * 0.48, 0.014 * S);
        arm.lowerAttachFrame.add(bracerTrim);
        bracerTrimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const tierCount = pauldronsTier === 3 ? 3 : 2;
            const sodeW = 0.135 * S * (0.92 + pauldronsTier * 0.08);
            for (let k = 0; k < tierCount; k++) {
                const plateGeo = bakeConvexEdgeHighlight(makeCurvedPatch(sodeW, 0.068 * S, 0.018 * S, 2.2 / Math.max(0.06, sodeW), 0.8 / Math.max(0.04, 0.068 * S), { oval: 0.14 }), 0.12);
                const plateMesh = makeMesh(`osode_plate_${side}_${k + 1}`, plateGeo, k === tierCount - 1 ? matBrass : matLacquer);
                plateMesh.position.set(sgn * (0.048 * S + k * 0.022 * S), 0.020 * S - k * 0.056 * S, 0);
                plateMesh.rotation.set(0, sgn * Math.PI * 0.5, -sgn * (0.32 - k * 0.06));
                pPivot.add(plateMesh);
                plateGeo.dispose();
            }
        } else {
            const capGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.095 * S, 0.088 * S, 0.016 * S, 2.6 / Math.max(0.05, 0.095 * S), 1.4 / Math.max(0.05, 0.088 * S), { oval: 0.65 }), 0.10);
            const capMesh = makeMesh(`sode_cap_${side}`, capGeo, matLacquer);
            capMesh.position.set(sgn * 0.032 * S, -0.02 * S, 0);
            capMesh.rotation.set(0, sgn * Math.PI * 0.5, -sgn * 0.25);
            arm.upperAttachFrame.add(capMesh);
            capGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matKimono, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const upperSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [Math.round(-38 * legLimitScale), Math.round(38 * legLimitScale)], z: [-22, 22] }
        };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const thighArmorGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.25, yEndFrac: 0.86, clearance: 0.015 * S, flareTop: 0.010 * S, flareBot: 0.014 * S
        });
        leg.upperAttachFrame.add(makeMesh(`haidate_thigh_${side}`, thighArmorGeo, matLeather));
        thighArmorGeo.dispose();

        const greaveGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.10, yEndFrac: 0.84, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`suneate_greave_${side}`, greaveGeo, matLacquer));
        greaveGeo.dispose();

        const kneeGeo = makeRoundedBox(0.072 * S, 0.076 * S, 0.030 * S, 0.014 * S, 2, 2.5);
        const kneePad = makeMesh(`knee_poleyn_${side}`, kneeGeo, matBrass);
        kneePad.position.set(0, -0.028 * S, 0.056 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHair, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.56, 0.04 * S, 0.02 * S], [0.24, 0.14, 0.10], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_samurai_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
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