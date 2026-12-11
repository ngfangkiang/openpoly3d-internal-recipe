// Asset: elf_shadowdancer | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Elf Shadowdancer with articulated elven ears, assassin cowl / moon circlet,
// shadow-silk scarf, conformed layered leather/cloth armor, and agile biped_humanoid rig.

export const meta = {
    id: 'elf_shadowdancer',
    name: 'Elf Shadowdancer',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'elf', 'shadowdancer', 'assassin', 'ranger', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'umbral_violet', options: ['umbral_violet', 'moonlit_jade', 'crimson_eclipse'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 0.98, min: 0.88, max: 1.14, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'assassin_cowl', options: ['assassin_cowl', 'circlet', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Umbral Shadowdancer',
            values: { colorway: 'umbral_violet', accentColor: '', buildWidth: 0.98, pauldronsTier: 2, headgearStyle: 'assassin_cowl', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Agile Blade-Scout',
            values: { colorway: 'moonlit_jade', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'High Eclipse Warden',
            values: { colorway: 'crimson_eclipse', accentColor: '', buildWidth: 1.12, pauldronsTier: 3, headgearStyle: 'assassin_cowl', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Midnight Veil',
            values: { colorway: 'umbral_violet', accentColor: '#B366FF', buildWidth: 0.98, pauldronsTier: 2, headgearStyle: 'circlet', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Moonlit Circlet',
            values: { colorway: 'moonlit_jade', accentColor: '#00E5FF', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'circlet', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['twin_moonblade_daggers', 'shadow_silk_cloak', 'elven_quiver_of_dusk', 'moonlit_shrine_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeLatheProfile,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHoodShell,
        mountPivotAtLocal, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['umbral_violet', 'moonlit_jade', 'crimson_eclipse'], 'umbral_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.14, 0.98);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['assassin_cowl', 'circlet', 'none'], 'assassin_cowl');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        umbral_violet: {
            tunic: '#2C2847', scarf: '#5D3B7A', trim: '#292833', sole: '#1E1D26',
            metal: '#C4CEDB', skin: '#F3D4C0', blush: '#F48C86', hair: '#D4D7EA', gem: '#B366FF'
        },
        moonlit_jade: {
            tunic: '#1E3C3B', scarf: '#2E7D6F', trim: '#252C2D', sole: '#1B2122',
            metal: '#D4B46A', skin: '#F4D6BE', blush: '#F28E84', hair: '#E6E2D5', gem: '#00E5FF'
        },
        crimson_eclipse: {
            tunic: '#3B1D2B', scarf: '#A82A3E', trim: '#251D22', sole: '#1B161A',
            metal: '#D6A656', skin: '#F2CCB4', blush: '#F2847E', hair: '#2D2838', gem: '#FF3B6B'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.umbral_violet;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.218 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.33 * S * buildWidth,
        torsoD: 0.232 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.372 * S,
        shoulderHalfW: 0.192 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.094 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_elf_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_elf_blush', 'organic_skin', { color: pal.blush, roughness: 0.56, metalness: 0.0, transparent: true, opacity: 0.42, depthWrite: false });
    const matTunic = makeMat('mat_elf_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matScarf = makeMat('mat_elf_scarf', 'cloth_accent', { color: pal.scarf, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_elf_leather', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.05, microKind: 'leather' });
    const matSole = makeMat('mat_elf_sole', 'secondary_trim', { color: pal.sole, roughness: 0.84, metalness: 0.03, microKind: 'rubber' });
    const matMetal = makeMat('mat_elf_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_elf_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGem = makeMat('mat_elf_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matChestSigil = makeCanvasDecal('decal_elf_chest_sigil', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.42;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.58, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = pal.trim;
        ctx.beginPath();
        ctx.arc(cx + rad * 0.24, cy - rad * 0.08, rad * 0.48, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.032;
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rad * 0.74, cy + Math.sin(a) * rad * 0.74);
            ctx.lineTo(cx + Math.cos(a) * rad * 0.96, cy + Math.sin(a) * rad * 0.96);
            ctx.stroke();
        }
    }, {
        size: 256, clipCircle: true, roughness: 0.34, metalness: 0.32,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.12,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.umbral_violet;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_elf_skin) matByName.mat_elf_skin.color.set(p.skin);
        if (matByName.mat_elf_tunic) matByName.mat_elf_tunic.color.set(p.tunic);
        if (matByName.mat_elf_scarf) matByName.mat_elf_scarf.color.set(p.scarf);
        if (matByName.mat_elf_leather) matByName.mat_elf_leather.color.set(p.trim);
        if (matByName.mat_elf_sole) matByName.mat_elf_sole.color.set(p.sole);
        if (matByName.mat_elf_metal) matByName.mat_elf_metal.color.set(p.metal);
        if (matByName.mat_elf_hair) matByName.mat_elf_hair.color.set(p.hair);
        if (matByName.mat_elf_gem) {
            matByName.mat_elf_gem.color.set(g);
            setDayEmissive(matByName.mat_elf_gem, g, 0.28);
            setNightEmissive(matByName.mat_elf_gem, g, 1.45);
        }
        if (matByName.decal_elf_chest_sigil) {
            setDayEmissive(matByName.decal_elf_chest_sigil, g, 0.12);
            setNightEmissive(matByName.decal_elf_chest_sigil, g, 0.85);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5, waistTuck: 0.22
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.066 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.196 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.012 * S, thickness: 0.014 * S, openFrontDeg: 26, lapelFlare: 0.014 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const chestGuardGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.48, L.torsoH * 0.88, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.015 * S
    });
    const chestGuard = markNamedPart(makeMesh('char_chest_guard', chestGuardGeo, matLeather));
    chestGuard.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestGuard);
    chestGuardGeo.dispose();

    mountSurfaceDecal('decal_chest_sigil', chestGuard, matChestSigil, [0.095 * S, 0.095 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto',
        offsetUV: [0, 0.01 * S], parent: trunk.upperTorsoHost
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const claspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.84, sgn * 0.56, 0.004 * S);
        const claspGeo = makeRoundedBox(0.026 * S, 0.032 * S, 0.014 * S, 0.006 * S, 2, 2.5);
        const claspMesh = makeMesh(`chest_clasp_${side}`, claspGeo, matMetal);
        claspMesh.position.set(claspPos[0], trunk.toUpperTorsoY(claspPos[1]), claspPos[2]);
        claspMesh.rotation.y = sgn * 0.46;
        trunk.upperTorsoHost.add(claspMesh);
        claspGeo.dispose();
    }

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.052 * S, 0.14 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.096 * S, 0, 0.003 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.022 * S, 0.010 * S, 2, 2.5), 0.12);
    const buckleMesh = makeMesh('char_belt_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const beltGemGeo = makeLatheProfile([[0, -0.014 * S], [0.016 * S, 0], [0, 0.014 * S]], 8, [1, 1, 0.65]);
    const beltGem = makeMesh('char_belt_gem', beltGemGeo, matGem, false);
    beltGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    trunk.torsoPivot.add(beltGem);
    beltGemGeo.dispose();

    const bandStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.82, 0.006 * S);
    const bandEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.35, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, bandStart, bandEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.034 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('shadow_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    for (const [idx, uVal] of [0.32, 0.62].entries()) {
        const studY = L.torsoH * (0.86 - uVal * 0.62);
        const studAng = 0.72 - uVal * 1.48;
        const sp = torsoSpec.evalOuterSurfaceAt(studY, studAng, 0.016 * S);
        const sGeo = makeRoundedBox(0.024 * S, 0.016 * S, 0.012 * S, 0.004 * S, 2, 2.4);
        const sMesh = makeMesh(`bandolier_stud_${idx + 1}`, sGeo, matMetal);
        sMesh.position.set(sp[0], sp[1], sp[2]);
        sMesh.rotation.set(0, studAng * 0.75, -0.58);
        trunk.torsoPivot.add(sMesh);
        sGeo.dispose();
    }

    const backCrestPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.64, Math.PI, 0.005 * S);
    const backCrestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.15 * S, 0.022 * S, 0.009 * S, 2, 2.4, 0.78), 0.12);
    const backCrest = markNamedPart(makeMesh('back_spine_crest', backCrestGeo, matMetal));
    backCrest.position.set(backCrestPos[0], trunk.toUpperTorsoY(backCrestPos[1]), backCrestPos[2]);
    trunk.upperTorsoHost.add(backCrest);
    backCrestGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bp = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.78, Math.PI - sgn * 0.42, 0.004 * S);
        const bGeo = makeRoundedBox(0.024 * S, 0.028 * S, 0.014 * S, 0.005 * S, 2, 2.4);
        const bMesh = makeMesh(`back_buckle_${side}`, bGeo, matMetal);
        bMesh.position.set(bp[0], trunk.toUpperTorsoY(bp[1]), bp[2]);
        bMesh.rotation.y = -sgn * 0.36;
        trunk.upperTorsoHost.add(bMesh);
        bGeo.dispose();
    }

    const pouchGeo = makeRoundedBox(0.068 * S, 0.088 * S, 0.048 * S, 0.016 * S, 2, 2.4);
    const pouchMesh = markNamedPart(makeMesh('hip_pouch_l', pouchGeo, matLeather));
    pouchMesh.position.set(pelvisW * 0.52, 0.015 * S, 0.022 * S);
    pouchMesh.rotation.set(0.08, 0.14, -0.18);
    trunk.hipsPivot.add(pouchMesh);
    pouchGeo.dispose();

    const flapGeo = makeRoundedBox(0.072 * S, 0.036 * S, 0.052 * S, 0.010 * S, 2, 2.4);
    const flapMesh = makeMesh('hip_pouch_flap_l', flapGeo, matScarf);
    flapMesh.position.set(pelvisW * 0.525, 0.044 * S, 0.024 * S);
    flapMesh.rotation.set(0.08, 0.14, -0.18);
    trunk.hipsPivot.add(flapMesh);
    flapGeo.dispose();

    const pClaspGeo = makeRoundedBox(0.018 * S, 0.022 * S, 0.014 * S, 0.004 * S, 2, 2.4);
    const pClasp = makeMesh('hip_pouch_clasp_l', pClaspGeo, matMetal);
    pClasp.position.set(pelvisW * 0.558, 0.032 * S, 0.026 * S);
    trunk.hipsPivot.add(pClasp);
    pClaspGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tasGeo = makeCurvedPatch(0.11 * S, 0.16 * S, 0.014 * S, 2.2 / Math.max(0.05, 0.11 * S), 0.6 / Math.max(0.05, 0.16 * S), { oval: 0.55 });
        const tasMesh = makeMesh(`hip_tasset_${side}`, tasGeo, matTunic);
        tasMesh.position.set(sgn * (pelvisW * 0.44), -0.045 * S, -0.028 * S);
        tasMesh.rotation.set(0.12, sgn * 1.25, sgn * 0.22);
        trunk.hipsPivot.add(tasMesh);
        tasGeo.dispose();
    }

    const backTasGeo = makeCurvedPatch(0.19 * S, 0.22 * S, 0.014 * S, 1.8 / Math.max(0.05, 0.19 * S), 0.8 / Math.max(0.05, 0.22 * S), { oval: 0.48 });
    const backTas = markNamedPart(makeMesh('back_coattail_panel', backTasGeo, matTunic));
    backTas.position.set(0, -0.068 * S, -(pelvisD * 0.52 + 0.014 * S));
    backTas.rotation.set(0.22, Math.PI, 0);
    trunk.hipsPivot.add(backTas);
    backTasGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.052 * S, 0.058 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.016 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${sideTag}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const blushGeo = makeLatheProfile([[0, -0.002 * S], [0.022 * S, 0], [0, 0.002 * S]], 10, [1.25, 0.72, 0.35]);
        const blushMesh = makeMesh(`cheek_blush_${sideTag}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: 0.0015 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalVinylHeadPoint(L.headH, sgn * 88, -2, -0.010 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [earPt[0], earPt[1] + L.headH * 0.46, earPt[2]], {
            role: 'ear_twitch', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-12, 12], z: [-14, 14] }
        });
        const earPts = [
            [-sgn * 0.012 * S, 0, 0.004 * S],
            [sgn * 0.048 * S, 0.016 * S, -0.018 * S],
            [sgn * 0.112 * S, 0.040 * S, -0.048 * S],
            [sgn * 0.158 * S, 0.058 * S, -0.072 * S]
        ];
        const earGeo = makeTaperedTube(earPts, [0.026 * S, 0.024 * S, 0.015 * S, 0.004 * S], 10, 8, {
            profile: 'blade_lock', aspect: 0.52, normalHint: [0, 0, 1]
        });
        earPivot.add(markNamedPart(makeMesh(`elf_ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();

        if (side === 'l') {
            for (const [idx, tPos] of [[0.068 * S, 0.024 * S, -0.026 * S], [0.094 * S, 0.034 * S, -0.038 * S]].entries()) {
                const cuffGeo = new THREE.TorusGeometry(0.017 * S - idx * 0.002 * S, 0.0036 * S, 6, 12);
                const cuffMesh = makeMesh(`ear_cuff_l_${idx + 1}`, cuffGeo, matMetal);
                cuffMesh.position.set(tPos[0], tPos[1], tPos[2]);
                cuffMesh.rotation.set(0.32, 1.15, 0.35);
                earPivot.add(cuffMesh);
                cuffGeo.dispose();
            }
        }
    }

    const hair = buildStylizedHairstyle(L.headH, 'ponytail', matHair, {
        underHelmet: headgearStyle === 'assassin_cowl',
        hasAhoge: headgearStyle !== 'assassin_cowl',
        claspMat: matMetal
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'assassin_cowl') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'assassin_cowl',
            faceOpenHalfWDeg: 56,
            browPeak: 0.024 * S,
            browOverhang: 0.026 * S,
            tailLength: 0.22 * S,
            tailDroop: 0.11 * S,
            neckDrapeDrop: 0.06 * S
        });
        const hoodMesh = markNamedPart(makeMesh('shadow_cowl_hood', hoodGeo, matTunic));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const peakPt = evalVinylHeadPoint(L.headH, 0, 44, 0.038 * S);
        const pinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.036 * S, 0.014 * S, 0.006 * S, 2, 2.5), 0.12);
        const pinMesh = makeMesh('cowl_brow_pin', pinGeo, matMetal);
        pinMesh.position.set(peakPt[0], peakPt[1] + L.headH * 0.46, peakPt[2]);
        pinMesh.rotation.set(-0.38, 0, Math.PI * 0.25);
        trunk.headPivot.add(pinMesh);
        pinGeo.dispose();
    } else if (headgearStyle === 'circlet') {
        const circPts = [];
        for (let i = 0; i <= 10; i++) {
            const az = -82 + (164 * i) / 10;
            const el = 32 + Math.cos((az * Math.PI) / 180) * 6;
            const pt = evalVinylHeadPoint(L.headH, az, el, 0.016 * S);
            circPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const circGeo = makeTaperedTube(circPts, 0.009 * S, 16, 8, { profile: 'd_trim', aspect: 1.45, normalHint: [0, 1, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh('elven_moon_circlet', circGeo, matMetal)));
        circGeo.dispose();

        const crownPt = evalVinylHeadPoint(L.headH, 0, 40, 0.022 * S);
        const cGemGeo = makeLatheProfile([[0, -0.018 * S], [0.014 * S, 0], [0, 0.022 * S]], 8, [1, 1, 0.65]);
        const cGem = makeMesh('circlet_moon_gem', cGemGeo, matGem, false);
        cGem.position.set(crownPt[0], crownPt[1] + L.headH * 0.46, crownPt[2]);
        cGem.rotation.x = -0.35;
        trunk.headPivot.add(cGem);
        cGemGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.055 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const armletGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.44, yEndFrac: 0.64, clearance: 0.011 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
        });
        arm.upperAttachFrame.add(makeMesh(`armlet_${side}`, armletGeo, matMetal));
        armletGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.86, clearance: 0.014 * S, flareTop: 0.011 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

        const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.11 * S, 0.026 * S, 0.005 * S, 2, 2.4, 0.72), 0.12);
        const finMesh = makeMesh(`bracer_fin_${side}`, finGeo, matMetal);
        finMesh.position.set(sgn * 0.052 * S, -L.lowerArmLen * 0.48, -0.006 * S);
        arm.lowerAttachFrame.add(finMesh);
        finGeo.dispose();

        const rGemGeo = makeLatheProfile([[0, -0.010 * S], [0.009 * S, 0], [0, 0.010 * S]], 8, [0.7, 1, 1]);
        const rGem = makeMesh(`bracer_rune_${side}`, rGemGeo, matGem, false);
        rGem.position.set(sgn * 0.058 * S, -L.lowerArmLen * 0.56, 0.004 * S);
        arm.lowerAttachFrame.add(rGem);
        rGemGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        const showPauldron = (pauldronsTier === 2 && side === 'l') || pauldronsTier >= 3;
        if (showPauldron) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.118 * S * (0.88 + pauldronsTier * 0.10);
            const pH = 0.132 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.020 * S, 2.8 / Math.max(0.05, pW), 1.5 / Math.max(0.05, pH), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matLeather));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const rimGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.72, pH * 0.62, 0.014 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.68 }), 0.12);
            const rimMesh = makeMesh(`pauldron_crest_${side}`, rimGeo, matMetal);
            rimMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            rimMesh.position.set(sgn * (pW * 0.28), 0.034 * S, 0);
            pPivot.add(rimMesh);
            rimGeo.dispose();
        }
    }

    let rightLegBone = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-48, 48], y: [-24, 24], z: side === 'l' ? [-14, 34] : [-34, 14] }
        });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.088 * S, 0.092 * S, 0.016 * S, 2.6 / Math.max(0.05, 0.088 * S), 1.6 / Math.max(0.05, 0.092 * S), { oval: 0.72 }), 0.12);
        const kneeMesh = makeMesh(`knee_guard_${side}`, kneeGeo, matMetal);
        kneeMesh.position.set(0, -0.012 * S, 0.058 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        if (side === 'r') {
            rightLegBone = leg.upperBone;
            const strapGeo = makeConformedLimbCuff(leg, {
                segment: 'upper', yStartFrac: 0.36, yEndFrac: 0.52, clearance: 0.012 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
            });
            leg.upperAttachFrame.add(makeMesh('thigh_holster_strap_r', strapGeo, matScarf));
            strapGeo.dispose();

            const sheathGeo = makeRoundedBox(0.034 * S, 0.14 * S, 0.042 * S, 0.010 * S, 2, 2.4, 0.72);
            const sheathMesh = markNamedPart(makeMesh('thigh_holster_sheath_r', sheathGeo, matLeather));
            sheathMesh.position.set(-0.072 * S, -L.upperLegLen * 0.46, 0.008 * S);
            sheathMesh.rotation.z = -0.14;
            leg.upperAttachFrame.add(sheathMesh);
            sheathGeo.dispose();
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSole, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    buildHumanoidScarf(torsoSpec, trunk, matScarf, {
        scale: S, side: 'l', cowlYFrac: 0.92,
        tailLen: 0.50 * S, tailSweepX: 0.09 * S, tailFlareZ: -0.11 * S, tasselMat: matMetal
    });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('quiver_slot', trunk.upperTorsoHost, [0.06 * S, trunk.toUpperTorsoY(L.torsoH * 0.62), -L.torsoD * 0.54], [0, Math.PI, -0.32], {
        accepts: ['ammo_quiver']
    });
    if (rightLegBone) {
        addSocket('thigh_holster_r', rightLegBone, [-0.078 * S, -L.upperLegLen * 0.46, 0.008 * S], [0, 0, -0.14], {
            accepts: ['weapon_melee']
        });
    }
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.54, 0.02 * S, 0.024 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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