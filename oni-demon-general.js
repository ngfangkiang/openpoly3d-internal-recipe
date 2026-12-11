// Asset: oni_demon_general | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Pivot: bottom-center
// Hero Oni Demon General with layered o-sode spiked shoulder armor, asymmetric horns & shimenawa back crest.

export const meta = {
    id: 'oni_demon_general',
    name: 'Oni Demon General with Spiked Shoulder Armor',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'boss_enemy', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'oni', 'demon', 'general', 'feudal_japan', 'samurai', 'vinyl_chibi'],
    region: ['feudal_japan'],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_shogun', options: ['crimson_shogun', 'obsidian_raijin', 'jade_yokai'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.22, min: 1.04, max: 1.34, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'horned_crown', options: ['horned_crown', 'kabuto_helm', 'bare_horns'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Oni General',
            values: { colorway: 'crimson_shogun', accentColor: '', buildWidth: 1.22, pauldronsTier: 2, headgearStyle: 'horned_crown', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Oni Vanguard',
            values: { colorway: 'crimson_shogun', accentColor: '', buildWidth: 1.04, pauldronsTier: 1, headgearStyle: 'bare_horns', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Obsidian Shogun Boss',
            values: { colorway: 'obsidian_raijin', accentColor: '', buildWidth: 1.34, pauldronsTier: 3, headgearStyle: 'kabuto_helm', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Thunder Oni (Night)',
            values: { colorway: 'obsidian_raijin', accentColor: '#FF3B6B', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'horned_crown', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Jade Yokai Warlord',
            values: { colorway: 'jade_yokai', accentColor: '#00E5FF', buildWidth: 1.16, pauldronsTier: 2, headgearStyle: 'kabuto_helm', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['oni_iron_kanabo', 'feudal_war_banner', 'shogun_kabuto_helm', 'crimson_torii_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeCurvedPatch, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, makeHelmetShell, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_shogun', 'obsidian_raijin', 'jade_yokai'], 'crimson_shogun');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.04, 1.34, 1.22);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['horned_crown', 'kabuto_helm', 'bare_horns'], 'horned_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crimson_shogun: {
            skin: '#C9423B', armor: '#2A2E38', gold: '#D4A24C', cloth: '#7A232C',
            rope: '#E8D5B0', horn: '#EDE2CC', hair: '#242731', leather: '#4A3121', gem: '#FF9E2C'
        },
        obsidian_raijin: {
            skin: '#434E68', armor: '#23262E', gold: '#E0B456', cloth: '#2B3B63',
            rope: '#E6DCC8', horn: '#D8DDE6', hair: '#D2D8E4', leather: '#2E2926', gem: '#00E5FF'
        },
        jade_yokai: {
            skin: '#3E8068', armor: '#2E3638', gold: '#D6A85C', cloth: '#5E2B3D',
            rope: '#E6D9BE', horn: '#E5DAC4', hair: '#232A2E', leather: '#453528', gem: '#FF3B6B'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crimson_shogun;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.45 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.26 * S,
        hipY: 0.67 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.19 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.225 * S,
        lowerArmLen: 0.215 * S,
        hipSpreadX: 0.102 * S * buildWidth,
        upperLegLen: 0.315 * S,
        lowerLegLen: 0.315 * S,
        soleH: 0.046 * S
    });

    const matSkin = makeMat('mat_oni_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matArmor = makeMat('mat_oni_armor', 'metal_hardware', {
        color: pal.armor, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, hdrClearcoat: 0.40
    });
    const matGold = makeMat('mat_oni_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35
    });
    const matCloth = makeMat('mat_oni_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRope = makeMat('mat_oni_rope', 'primary_surface', {
        color: pal.rope, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket'
    });
    const matHorn = makeMat('mat_oni_horn', 'secondary_trim', {
        color: pal.horn, roughness: 0.52, metalness: 0.03, microKind: 'horn_bone'
    });
    const matHair = makeMat('mat_oni_hair', 'primary_surface', {
        color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72
    });
    const matLeather = makeMat('mat_oni_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matGem = makeMat('mat_oni_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_oni_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#1E2028';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.gold;
        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3 - Math.PI * 0.5;
            const tx = cx + Math.cos(ang) * r * 0.40;
            const ty = cy + Math.sin(ang) * r * 0.40;
            ctx.beginPath();
            ctx.arc(tx, ty, r * 0.19, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_shogun;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_oni_skin) matByName.mat_oni_skin.color.set(p.skin);
        if (matByName.mat_oni_armor) matByName.mat_oni_armor.color.set(p.armor);
        if (matByName.mat_oni_gold) matByName.mat_oni_gold.color.set(p.gold);
        if (matByName.mat_oni_cloth) matByName.mat_oni_cloth.color.set(p.cloth);
        if (matByName.mat_oni_rope) matByName.mat_oni_rope.color.set(p.rope);
        if (matByName.mat_oni_horn) matByName.mat_oni_horn.color.set(p.horn);
        if (matByName.mat_oni_hair) matByName.mat_oni_hair.color.set(p.hair);
        if (matByName.mat_oni_leather) matByName.mat_oni_leather.color.set(p.leather);
        if (matByName.mat_oni_gem) {
            matByName.mat_oni_gem.color.set(g);
            setDayEmissive(matByName.mat_oni_gem, g, 0.28);
            setNightEmissive(matByName.mat_oni_gem, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.22 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matCloth);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('oni_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const haoriGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.015 * S, openFrontDeg: 48, lapelFlare: 0.014 * S, hemFlare: 0.020 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('oni_haori_vest', haoriGeo, matCloth)));
    haoriGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.92, {
        isArmorPlate: true, clearance: 0.009 * S, thickness: 0.019 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('oni_do_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const chestRimGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.41, L.torsoH * 0.46, {
        isTrimBand: true, thickness: 0.012 * S
    });
    const chestRim = makeMesh('oni_cuirass_rim', chestRimGeo, matGold);
    chestRim.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestRim);
    chestRimGeo.dispose();

    const obiGeo = makeConformedGarmentShell(torsoSpec, 0.048 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('oni_obi_sash', obiGeo, matRope)));
    obiGeo.dispose();

    const frontBucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.064 * S, 0.026 * S, 0.010 * S, 2, 2.5), 0.10);
    const buckleMesh = makeMesh('oni_belt_clasp', buckleGeo, matGold);
    buckleMesh.position.set(frontBucklePos[0], frontBucklePos[1], frontBucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const beltGem = makeMesh('oni_belt_core', makeRoundedBox(0.032 * S, 0.032 * S, 0.020 * S, 0.009 * S, 2, 2.6), matGem, false);
    beltGem.position.set(frontBucklePos[0], frontBucklePos[1], frontBucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(beltGem);

    const chestMedPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.005 * S);
    const rMed = 0.056 * S;
    const medGeo = makeLatheProfile([
        [0, -0.010 * S], [rMed, -0.010 * S], [rMed * 1.04, 0], [rMed * 0.92, 0.012 * S], [0, 0.012 * S]
    ], 20);
    const medMesh = markNamedPart(makeMesh('oni_chest_medallion', medGeo, matGold));
    medMesh.rotation.x = Math.PI * 0.5;
    medMesh.position.set(chestMedPos[0], trunk.toUpperTorsoY(chestMedPos[1]), chestMedPos[2]);
    trunk.upperTorsoHost.add(medMesh);
    medGeo.dispose();
    mountSurfaceDecal('oni_chest_crest_decal', medMesh, matCrestDecal, [rMed * 1.65, rMed * 1.65], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.55, 0.010 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.14 * S, -0.68, 0.012 * S);
    const juzuStrapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        inBackMountSpace: false, clearance: 0.022 * S, strapWidth: 0.024 * S, strapThick: 0.010 * S
    });
    trunk.torsoPivot.add(makeMesh('oni_juzu_strap', juzuStrapGeo, matLeather));
    juzuStrapGeo.dispose();

    const rBead = 0.022 * S;
    for (let i = 0; i < 5; i++) {
        const u = 0.14 + i * 0.18;
        const bY = L.torsoH * (0.84 - u * 0.66);
        const bAng = 0.52 - u * 1.12;
        const bPos = torsoSpec.evalOuterSurfaceAt(bY, bAng, 0.014 * S);
        const beadGeo = new THREE.SphereGeometry(rBead, 10, 8);
        const bead = makeMesh(`oni_juzu_bead_${i}`, beadGeo, i === 2 ? matGold : matCloth);
        bead.position.set(bPos[0], bPos[1], bPos[2]);
        trunk.torsoPivot.add(bead);
        beadGeo.dispose();
    }

    const gourdPos = torsoSpec.evalOuterSurfaceAt(0.06 * S, -Math.PI * 0.56, 0.024 * S);
    const gourdGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0.012 * S], [0.044 * S, 0.042 * S], [0.020 * S, 0.078 * S],
        [0.030 * S, 0.106 * S], [0.012 * S, 0.132 * S], [0.014 * S, 0.146 * S], [0, 0.148 * S]
    ], 14);
    const gourdMesh = markNamedPart(makeMesh('oni_sake_gourd', gourdGeo, matGold));
    gourdMesh.position.set(gourdPos[0], gourdPos[1] - 0.11 * S, gourdPos[2]);
    gourdMesh.rotation.set(0.18, 0, -0.24);
    trunk.hipsPivot.add(gourdMesh);
    gourdGeo.dispose();

    const tassetConfigs = [
        { tag: 'front', x: 0, z: pelvisD * 0.52, rotY: 0, rotX: -0.14, w: 0.15 * S * buildWidth },
        { tag: 'back', x: 0, z: -pelvisD * 0.52, rotY: Math.PI, rotX: -0.14, w: 0.16 * S * buildWidth },
        { tag: 'l', x: pelvisW * 0.52, z: 0, rotY: Math.PI * 0.5, rotX: -0.18, w: 0.15 * S },
        { tag: 'r', x: -pelvisW * 0.52, z: 0, rotY: -Math.PI * 0.5, rotX: -0.18, w: 0.15 * S }
    ];
    for (const tc of tassetConfigs) {
        const tGroup = makeGroup(`kusazuri_${tc.tag}_group`);
        tGroup.position.set(tc.x, 0.02 * S, tc.z);
        tGroup.rotation.set(0, tc.rotY, 0);
        const tGeo = bakeConvexEdgeHighlight(makeCurvedPatch(tc.w, 0.165 * S, 0.016 * S, 1.8 / Math.max(0.08, tc.w), 0.6, { oval: 0.18 }), 0.10);
        const tPlate = makeMesh(`oni_kusazuri_${tc.tag}`, tGeo, matArmor);
        tPlate.position.set(0, -0.075 * S, 0.010 * S);
        tPlate.rotation.x = tc.rotX;
        tGroup.add(tPlate);
        tGeo.dispose();

        const trimGeo = makeRoundedBox(tc.w * 0.94, 0.020 * S, 0.022 * S, 0.005 * S, 2, 2.4);
        const tTrim = makeMesh(`oni_kusazuri_trim_${tc.tag}`, trimGeo, matGold);
        tTrim.position.set(0, -0.145 * S, 0.022 * S);
        tTrim.rotation.x = tc.rotX;
        tGroup.add(tTrim);
        trimGeo.dispose();
        trunk.hipsPivot.add(tGroup);
    }

    const backKnotPos = torsoSpec.evalOuterSurfaceAt(0.11 * S, Math.PI, 0.016 * S);
    const knotCoreGeo = makeRoundedBox(0.085 * S, 0.075 * S, 0.062 * S, 0.024 * S, 2, 2.5);
    const knotCore = markNamedPart(makeMesh('oni_shimenawa_knot', knotCoreGeo, matRope));
    knotCore.position.set(backKnotPos[0], backKnotPos[1], backKnotPos[2]);
    trunk.torsoPivot.add(knotCore);
    knotCoreGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const loopGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.075 * S, 0.048 * S, -0.026 * S],
            [sgn * 0.118 * S, 0.012 * S, -0.032 * S],
            [sgn * 0.072 * S, -0.036 * S, -0.020 * S],
            [0, -0.012 * S, 0]
        ], [0.022 * S, 0.030 * S, 0.032 * S, 0.026 * S, 0.020 * S], 12, 8);
        const loopMesh = makeMesh(`oni_shimenawa_loop_${tag}`, loopGeo, matRope);
        loopMesh.position.set(backKnotPos[0], backKnotPos[1], backKnotPos[2]);
        trunk.torsoPivot.add(loopMesh);
        loopGeo.dispose();

        const tailGeo = makeTaperedTube([
            [sgn * 0.025 * S, -0.015 * S, -0.010 * S],
            [sgn * 0.052 * S, -0.095 * S, -0.028 * S],
            [sgn * 0.064 * S, -0.175 * S, -0.038 * S]
        ], [0.020 * S, 0.024 * S, 0.014 * S], 10, 8);
        const tailMesh = makeMesh(`oni_shimenawa_tail_${tag}`, tailGeo, matRope);
        tailMesh.position.set(backKnotPos[0], backKnotPos[1], backKnotPos[2]);
        trunk.torsoPivot.add(tailMesh);
        tailGeo.dispose();
    }

    const backPlatePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, Math.PI, 0.008 * S);
    const backCrestGeo = makeLatheProfile([
        [0, -0.012 * S], [0.072 * S, -0.012 * S], [0.076 * S, 0], [0.064 * S, 0.016 * S], [0, 0.016 * S]
    ], 16);
    const backCrest = markNamedPart(makeMesh('oni_back_war_crest', backCrestGeo, matGold));
    backCrest.rotation.x = -Math.PI * 0.5;
    backCrest.position.set(backPlatePos[0], trunk.toUpperTorsoY(backPlatePos[1]), backPlatePos[2]);
    trunk.upperTorsoHost.add(backCrest);
    backCrestGeo.dispose();

    const backCore = makeMesh('oni_back_core', makeRoundedBox(0.036 * S, 0.036 * S, 0.022 * S, 0.010 * S, 2, 2.5), matGem, false);
    backCore.position.set(backPlatePos[0], trunk.toUpperTorsoY(backPlatePos[1]), backPlatePos[2] - 0.012 * S);
    trunk.upperTorsoHost.add(backCore);

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.058 * S, 0.066 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.064 * S, 0], [0.088 * S, 0.006 * S], [0.094 * S, 0.028 * S],
        [0.084 * S, 0.054 * S], [0.066 * S, 0.050 * S], [0.064 * S, 0]
    ], 16);
    const collarMesh = makeMesh('oni_nodowa_collar', collarGeo, matArmor);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.024 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('oni_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'single',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const bInner = evalVinylHeadPoint(L.headH, sgn * 8, 8, 0.010 * S);
        const bMid = evalVinylHeadPoint(L.headH, sgn * 24, 15, 0.012 * S);
        const bOuter = evalVinylHeadPoint(L.headH, sgn * 38, 19, 0.006 * S);
        const browGeo = makeTaperedTube([bInner, bMid, bOuter], [0.013 * S, 0.015 * S, 0.008 * S], 8, 6);
        const browMesh = makeMesh(`oni_brow_${tag}`, browGeo, matHair);
        browMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(browMesh);
        browGeo.dispose();

        const earBase = evalVinylHeadPoint(L.headH, sgn * 90, -2, -0.012 * S);
        const earGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.036 * S, 0.016 * S, -0.010 * S],
            [sgn * 0.068 * S, 0.044 * S, -0.024 * S]
        ], [0.024 * S, 0.018 * S, 0.005 * S], 8, 6, { profile: 'blade_lock', widthHint: [0, 1, 0] });
        const earMesh = makeMesh(`oni_ear_${tag}`, earGeo, matSkin);
        earMesh.position.set(earBase[0], L.headH * 0.46 + earBase[1], earBase[2]);
        trunk.headPivot.add(earMesh);
        earGeo.dispose();
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matSkin, lip: matCloth, teeth: matHorn
    }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle || 'feral_snout',
        mouthStyle: roleProfile.mouthStyle || 'tusked_jaw'
    });

    const hornLBase = evalVinylHeadPoint(L.headH, 26, 46, -0.016 * S);
    const hornLGeo = makeTaperedTube([
        [0, 0, 0],
        [0.032 * S, 0.068 * S, 0.028 * S],
        [0.048 * S, 0.145 * S, 0.044 * S],
        [0.026 * S, 0.215 * S, 0.032 * S]
    ], [0.032 * S, 0.025 * S, 0.016 * S, 0.004 * S], 12, 10);
    const hornL = markNamedPart(makeMesh('oni_horn_l', hornLGeo, matHorn));
    hornL.position.set(hornLBase[0], L.headH * 0.46 + hornLBase[1], hornLBase[2]);
    trunk.headPivot.add(hornL);
    hornLGeo.dispose();

    const hornRingGeo = new THREE.TorusGeometry(0.028 * S, 0.008 * S, 8, 14);
    const hornRingL = makeMesh('oni_horn_ring_l', hornRingGeo, matGold);
    hornRingL.position.set(hornLBase[0] + 0.022 * S, L.headH * 0.46 + hornLBase[1] + 0.046 * S, hornLBase[2] + 0.018 * S);
    hornRingL.rotation.set(Math.PI * 0.42, 0.22, -0.32);
    trunk.headPivot.add(hornRingL);

    const hornRBase = evalVinylHeadPoint(L.headH, -26, 46, -0.016 * S);
    const hornRGeo = makeTaperedTube([
        [0, 0, 0],
        [-0.030 * S, 0.060 * S, 0.026 * S],
        [-0.044 * S, 0.118 * S, 0.038 * S],
        [-0.034 * S, 0.148 * S, 0.034 * S]
    ], [0.032 * S, 0.025 * S, 0.018 * S, 0.012 * S], 10, 10);
    const hornR = markNamedPart(makeMesh('oni_horn_r', hornRGeo, matHorn));
    hornR.position.set(hornRBase[0], L.headH * 0.46 + hornRBase[1], hornRBase[2]);
    trunk.headPivot.add(hornR);
    hornRGeo.dispose();

    const hornRingR = makeMesh('oni_horn_ring_r', hornRingGeo, matArmor);
    hornRingR.position.set(hornRBase[0] - 0.026 * S, L.headH * 0.46 + hornRBase[1] + 0.056 * S, hornRBase[2] + 0.022 * S);
    hornRingR.rotation.set(Math.PI * 0.42, -0.22, 0.32);
    trunk.headPivot.add(hornRingR);
    hornRingGeo.dispose();

    if (headgearStyle === 'kabuto_helm') {
        const hairUnder = buildStylizedHairstyle(L.headH, 'topknot', matHair, { underHelmet: true, claspMat: matGold });
        hairUnder.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairUnder.group);

        const helmCfg = {
            style: 'combat_helm', crownExpand: 1.12, sideExpand: 1.11, backExpand: 1.15,
            wallThick: 0.018 * S, faceOpenHalfWDeg: 56, browPeak: 0.024 * S, browOverhang: 0.020 * S, napeFlare: 0.032 * S
        };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('oni_kabuto_helm', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const crestPt = evalVinylHeadPoint(L.headH, 0, 34, 0.048 * S);
        for (const sgn of [-1, 1]) {
            const kGeo = makeBeveledExtrude([
                [0, 0], [sgn * 0.045 * S, 0.015 * S], [sgn * 0.135 * S, 0.095 * S],
                [sgn * 0.155 * S, 0.165 * S], [sgn * 0.108 * S, 0.120 * S], [sgn * 0.036 * S, 0.042 * S], [0, 0.028 * S]
            ], 0.014 * S, 0.004 * S);
            const kMesh = makeMesh(`oni_kuwagata_${sgn > 0 ? 'l' : 'r'}`, kGeo, matGold);
            kMesh.position.set(crestPt[0], L.headH * 0.46 + crestPt[1], crestPt[2]);
            trunk.headPivot.add(kMesh);
            kGeo.dispose();
        }
        const kOrb = makeMesh('oni_kabuto_orb', new THREE.SphereGeometry(0.026 * S, 10, 8), matGem, false);
        kOrb.position.set(crestPt[0], L.headH * 0.46 + crestPt[1] + 0.018 * S, crestPt[2] + 0.010 * S);
        trunk.headPivot.add(kOrb);
    } else if (headgearStyle === 'horned_crown') {
        const hairTop = buildStylizedHairstyle(L.headH, 'topknot', matHair, { claspMat: matGold });
        hairTop.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairTop.group);

        const bandPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + (i / 16) * 360;
            bandPts.push(evalVinylHeadPoint(L.headH, az, 26, 0.014 * S));
        }
        const bandGeo = makeTaperedTube(bandPts, 0.016 * S, 20, 8, { closed: true, profile: 'strap', aspect: 1.5 });
        const bandMesh = markNamedPart(makeMesh('oni_hachimaki_band', bandGeo, matGold));
        bandMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(bandMesh);
        bandGeo.dispose();

        const browCenter = evalVinylHeadPoint(L.headH, 0, 28, 0.026 * S);
        const crestGeo = makeBeveledExtrude([
            [-0.042 * S, 0], [0.042 * S, 0], [0.056 * S, 0.048 * S],
            [0.022 * S, 0.032 * S], [0, 0.072 * S], [-0.022 * S, 0.032 * S], [-0.056 * S, 0.048 * S]
        ], 0.014 * S, 0.004 * S);
        const crestMesh = makeMesh('oni_crown_crest', crestGeo, matGold);
        crestMesh.position.set(browCenter[0], L.headH * 0.46 + browCenter[1] - 0.014 * S, browCenter[2]);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();

        const crownGem = makeMesh('oni_crown_gem', makeRoundedBox(0.024 * S, 0.028 * S, 0.018 * S, 0.007 * S, 2, 2.5), matGem, false);
        crownGem.position.set(browCenter[0], L.headH * 0.46 + browCenter[1] + 0.008 * S, browCenter[2] + 0.008 * S);
        trunk.headPivot.add(crownGem);
    } else {
        const hairMohawk = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matGold });
        hairMohawk.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairMohawk.group);
    }

    const rSpikeBase = 0.020 * S;
    const spikeGeoStd = makeLatheProfile([
        [0, 0], [rSpikeBase * 1.18, 0], [rSpikeBase * 1.24, 0.012 * S],
        [rSpikeBase * 0.82, 0.016 * S], [rSpikeBase * 0.46, 0.058 * S], [0, 0.095 * S]
    ], 10);
    const spikeGeoHero = makeLatheProfile([
        [0, 0], [rSpikeBase * 1.38, 0], [rSpikeBase * 1.44, 0.014 * S],
        [rSpikeBase * 0.96, 0.020 * S], [rSpikeBase * 0.54, 0.078 * S], [0, 0.132 * S]
    ], 10);
    const spikeGeoSmall = makeLatheProfile([
        [0, 0], [0.012 * S, 0], [0.009 * S, 0.024 * S], [0, 0.048 * S]
    ], 8);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.064 * S, rJoint: 0.052 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.10, yEndFrac: 0.92,
            clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`oni_bracer_${side}`, bracerGeo, matArmor)));
        bracerGeo.dispose();

        const wristBandGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.78, yEndFrac: 0.94,
            clearance: 0.022 * S, flareTop: 0.006 * S, flareBot: 0.004 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`oni_wrist_band_${side}`, wristBandGeo, matGold));
        wristBandGeo.dispose();

        for (let si = 0; si < 2; si++) {
            const bSpike = makeMesh(`oni_bracer_spike_${side}_${si}`, spikeGeoSmall, matGold);
            bSpike.position.set(sgn * 0.056 * S, -(0.065 + si * 0.065) * S, -0.012 * S);
            bSpike.rotation.z = -sgn * (Math.PI * 0.45);
            arm.lowerAttachFrame.add(bSpike);
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const capGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.125 * S, 0.125 * S, 0.020 * S, 2.8 / (0.125 * S), 1.8 / (0.125 * S), { oval: 0.76 }), 0.10);
            const capMesh = markNamedPart(makeMesh(`oni_shoulder_cap_${side}`, capGeo, matArmor));
            capMesh.position.set(sgn * 0.036 * S, -0.015 * S, 0);
            capMesh.rotation.set(0, sgn * Math.PI * 0.5, 0);
            arm.upperAttachFrame.add(capMesh);
            capGeo.dispose();

            const capSpike = makeMesh(`oni_cap_spike_${side}`, spikeGeoStd, matGold);
            capSpike.position.set(sgn * 0.052 * S, 0.012 * S, 0);
            capSpike.rotation.z = -sgn * (Math.PI * 0.36);
            arm.upperAttachFrame.add(capSpike);
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.018 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.044 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 45] } : { z: [-45, 10] }
            });

            const tierScale = pauldronsTier === 3 ? 1.22 : 1.0;
            const pW = 0.185 * S * tierScale;
            const pH = 0.195 * S * tierScale;

            makeStrutBetween(`pauldron_bridge_${side}`, [-sgn * 0.025 * S, -0.012 * S, 0], [sgn * 0.045 * S, 0.018 * S, 0], 0.020 * S, matLeather, {
                embed: 0.016 * S, parent: pPivot
            });

            const domeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.028 * S, 2.4 / Math.max(0.08, pW), 1.5 / Math.max(0.08, pH), { oval: 0.62 }), 0.14);
            const domeMesh = markNamedPart(makeMesh(`oni_pauldron_dome_${side}`, domeGeo, matArmor));
            domeMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            domeMesh.position.set(sgn * (pW * 0.34), 0.026 * S, 0);
            pPivot.add(domeMesh);
            domeGeo.dispose();

            const rimGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 1.04, 0.036 * S, 0.032 * S, 2.2 / Math.max(0.08, pW), 0.4, { oval: 0.20 }), 0.12);
            const rimMesh = makeMesh(`oni_pauldron_rim_${side}`, rimGeo, matGold);
            rimMesh.position.set(sgn * (pW * 0.66), -0.056 * S, 0);
            rimMesh.rotation.set(0, sgn * Math.PI * 0.5, sgn * 0.22);
            pPivot.add(rimMesh);
            rimGeo.dispose();

            const lamGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.88, 0.095 * S, 0.020 * S, 2.0 / Math.max(0.08, pW), 0.5, { oval: 0.22 }), 0.10);
            const lamMesh = makeMesh(`oni_pauldron_lamella_${side}`, lamGeo, matArmor);
            lamMesh.position.set(sgn * (pW * 0.72), -0.112 * S, 0);
            lamMesh.rotation.set(0, sgn * Math.PI * 0.5, sgn * 0.18);
            pPivot.add(lamMesh);
            lamGeo.dispose();

            const heroSpike = makeMesh(`oni_pauldron_spike_hero_${side}`, spikeGeoHero, matGold);
            heroSpike.position.set(sgn * (pW * 0.42), 0.052 * S, 0);
            heroSpike.rotation.set(0, 0, -sgn * 0.52);
            pPivot.add(heroSpike);

            const spikeOffsets = [
                { dx: pW * 0.28, dy: 0.044 * S, dz: 0.068 * S, rx: 0.42, rz: -sgn * 0.38 },
                { dx: pW * 0.28, dy: 0.044 * S, dz: -0.068 * S, rx: -0.42, rz: -sgn * 0.38 },
                { dx: pW * 0.60, dy: -0.008 * S, dz: 0.046 * S, rx: 0.28, rz: -sgn * 1.05 },
                { dx: pW * 0.60, dy: -0.008 * S, dz: -0.046 * S, rx: -0.28, rz: -sgn * 1.05 }
            ];
            for (const [si, so] of spikeOffsets.entries()) {
                const sp = makeMesh(`oni_pauldron_spike_${side}_${si}`, spikeGeoStd, si < 2 ? matGold : matHorn);
                sp.position.set(sgn * so.dx, so.dy, so.dz);
                sp.rotation.set(so.rx, 0, so.rz);
                pPivot.add(sp);
            }

            if (pauldronsTier >= 3) {
                const wingGeo = makeBeveledExtrude([
                    [0, 0], [sgn * 0.095 * S, 0.025 * S], [sgn * 0.135 * S, 0.105 * S],
                    [sgn * 0.065 * S, 0.092 * S], [sgn * 0.015 * S, 0.052 * S]
                ], 0.022 * S, 0.006 * S);
                const wingMesh = markNamedPart(makeMesh(`oni_pauldron_crest_${side}`, wingGeo, matArmor));
                wingMesh.position.set(sgn * (pW * 0.12), 0.046 * S, -0.011 * S);
                pPivot.add(wingMesh);
                wingGeo.dispose();

                const pGem = makeMesh(`oni_pauldron_gem_${side}`, new THREE.SphereGeometry(0.024 * S, 10, 8), matGem, false);
                pGem.position.set(sgn * (pW * 0.68), -0.042 * S, 0);
                pPivot.add(pGem);
            }
        }
    }

    spikeGeoStd.dispose();
    spikeGeoHero.dispose();
    spikeGeoSmall.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matCloth, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.072 * S, rJoint: 0.060 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const upperSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [-26, 26], y: [-18, 18], z: [-18, 18] } };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.06, yEndFrac: 0.86,
            clearance: 0.014 * S, flareTop: 0.014 * S, flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(markNamedPart(makeMesh(`oni_greave_${side}`, greaveGeo, matArmor)));
        greaveGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.095 * S, 0.092 * S, 0.018 * S, 2.6 / (0.095 * S), 1.4 / (0.092 * S), { oval: 0.65 }), 0.12);
        const kneeMesh = makeMesh(`oni_knee_guard_${side}`, kneeGeo, matGold);
        kneeMesh.position.set(0, -0.025 * S, 0.072 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matArmor, hardware: matGold
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.54, 0.02 * S, -0.02 * S], [0.25, 0, 0], {
        accepts: ['weapon_melee']
    });
    if (faceRes?.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, -0.015 * S, 0.14 * S], [0, 0, 0], {
            accepts: ['vfx_breath']
        });
    }

    addAutoCollider(animGroup, { name: 'col_oni_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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