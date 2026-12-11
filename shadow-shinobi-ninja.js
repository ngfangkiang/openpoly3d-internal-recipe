// Asset: shadow_shinobi_ninja | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Style: vinyl_chibi
// Features: Cowl/Topknot/Headband headgear, lamellar chest guard, diagonal bandolier, back scroll, scarf & agile shinobi rig.

export const meta = {
    id: 'shadow_shinobi_ninja',
    name: 'Shadow Shinobi Ninja',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'ninja', 'assassin', 'shinobi', 'feudal_japan', 'vinyl_chibi'],
    region: ['feudal_japan'],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'midnight_clan', options: ['midnight_clan', 'crimson_kunoichi', 'jade_phantom'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'shinobi_cowl', options: ['shinobi_cowl', 'masked_topknot', 'stealth_hoodless'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Midnight Shinobi',
            values: { colorway: 'midnight_clan', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'shinobi_cowl', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stealth Scout',
            values: { colorway: 'midnight_clan', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'stealth_hoodless', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Crimson Master',
            values: { colorway: 'crimson_kunoichi', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'shinobi_cowl', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Jade Nightwatch',
            values: { colorway: 'jade_phantom', accentColor: '#00E5FF', buildWidth: 0.96, pauldronsTier: 2, headgearStyle: 'masked_topknot', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Ronin Topknot',
            values: { colorway: 'crimson_kunoichi', accentColor: '#FF9E2C', buildWidth: 1.04, pauldronsTier: 1, headgearStyle: 'masked_topknot', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['shinobi_ninjato_blade', 'shuriken_star_pack', 'feudal_dojo_lantern', 'wooden_kunai_target'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, makeHoodShell, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['midnight_clan', 'crimson_kunoichi', 'jade_phantom'], 'midnight_clan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['shinobi_cowl', 'masked_topknot', 'stealth_hoodless'], 'shinobi_cowl');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        midnight_clan: {
            suit: '#283040', sash: '#C93B4B', leather: '#3A2A22', metal: '#556070',
            brass: '#D4A24C', skin: '#F4C6A8', hair: '#262A34', scroll: '#EFE4CE', gem: '#FF3B6B'
        },
        crimson_kunoichi: {
            suit: '#3B232E', sash: '#D94B43', leather: '#2D2124', metal: '#8A96A6',
            brass: '#E2B454', skin: '#F5C9AD', hair: '#2A2328', scroll: '#F2E8D5', gem: '#FF9E2C'
        },
        jade_phantom: {
            suit: '#22363A', sash: '#3B8C5A', leather: '#282E32', metal: '#5C6F78',
            brass: '#D4B05A', skin: '#ECC0A2', hair: '#242B30', scroll: '#E8E3D0', gem: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.midnight_clan;
    const gemHex = resolveHex(accentColor, pal.gem);
    const isMasked = headgearStyle !== 'stealth_hoodless';
    const hasScarf = headgearStyle !== 'stealth_hoodless';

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
        shoulderHalfW: 0.194 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.094 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rEye: 0.066 * 0.42 * S,
        rScroll: 0.032 * S,
        scrollLen: 0.30 * S,
        rGourd: 0.038 * S,
        rRivet: 0.008 * S
    });

    const matSkin = makeMat('mat_ninja_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matSuit = makeMat('mat_ninja_suit', 'primary_surface', { color: pal.suit, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matSash = makeMat('mat_ninja_sash', 'cloth_accent', { color: pal.sash, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_ninja_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_ninja_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matBrass = makeMat('mat_ninja_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.30 });
    const matHair = makeMat('mat_ninja_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matScroll = makeMat('mat_ninja_scroll', 'wood_natural', { color: pal.scroll, roughness: 0.86, metalness: 0.01, microKind: 'cloth' });
    const matGem = makeMat('mat_ninja_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_ninja_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.36;
        ctx.strokeStyle = '#E8EDF2';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = gemHex;
        ctx.beginPath();
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            const aMid = a + Math.PI * 0.25;
            const px = cx + Math.cos(a) * (rOuter * 0.78);
            const py = cy + Math.sin(a) * (rOuter * 0.78);
            const mx = cx + Math.cos(aMid) * (rOuter * 0.24);
            const my = cy + Math.sin(aMid) * (rOuter * 0.24);
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
            ctx.lineTo(mx, my);
        }
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#1E242E';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        roughness: 0.28,
        metalness: 0.35,
        dayEmissive: gemHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.midnight_clan;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_ninja_suit) matByName.mat_ninja_suit.color.set(p.suit);
        if (matByName.mat_ninja_sash) matByName.mat_ninja_sash.color.set(p.sash);
        if (matByName.mat_ninja_leather) matByName.mat_ninja_leather.color.set(p.leather);
        if (matByName.mat_ninja_metal) matByName.mat_ninja_metal.color.set(p.metal);
        if (matByName.mat_ninja_brass) matByName.mat_ninja_brass.color.set(p.brass);
        if (matByName.mat_ninja_skin) matByName.mat_ninja_skin.color.set(p.skin);
        if (matByName.mat_ninja_scroll) matByName.mat_ninja_scroll.color.set(p.scroll);
        if (matByName.mat_ninja_gem) {
            matByName.mat_ninja_gem.color.set(g);
            setDayEmissive(matByName.mat_ninja_gem, g, 0.22);
            setNightEmissive(matByName.mat_ninja_gem, g, 1.35);
        }
        if (matByName.mat_ninja_crest_decal) {
            setDayEmissive(matByName.mat_ninja_crest_decal, g, 0.12);
            setNightEmissive(matByName.mat_ninja_crest_decal, g, 0.85);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matSuit);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('shinobi_torso', torsoSpec.makeTorsoGeo(), matSuit));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 28, lapelFlare: 0.014 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('shinobi_vest', vestGeo, matSuit)));
    vestGeo.dispose();

    const chestArmorGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.52, L.torsoH * 0.91, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S
    });
    const chestArmor = markNamedPart(makeMesh('shinobi_chest_guard', chestArmorGeo, matMetal));
    chestArmor.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestArmor);
    chestArmorGeo.dispose();

    for (const [idx, ribFrac] of [0.58, 0.74].entries()) {
        const ribY = L.torsoH * ribFrac;
        const ribGeo = makeConformedGarmentShell(torsoSpec, ribY - 0.012 * S, ribY + 0.012 * S, {
            isTrimBand: true, thickness: 0.010 * S
        });
        const ribMesh = markNamedPart(makeMesh(`shinobi_lamellar_rib_${idx + 1}`, ribGeo, matLeather));
        ribMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
        trunk.upperTorsoHost.add(ribMesh);
        ribGeo.dispose();
    }

    const obiGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('shinobi_obi_sash', obiGeo, matSash)));
    obiGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleFrameGeo = makeRoundedBox(0.062 * S, 0.052 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckleFrame = makeMesh('obi_buckle_frame', buckleFrameGeo, matBrass);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.014 * S, 0.006 * S, 2, 2.4);
    const buckleGem = makeMesh('obi_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.009 * S);
    buckleGem.rotation.z = Math.PI * 0.25;
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.90, 0],
        [-L.torsoW * 0.42, 0.09 * S, 0],
        { inBackMountSpace: false, clearance: 0.022 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('shinobi_bandolier_strap', strapGeo, matLeather)));
    strapGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const t = 0.25 + i * 0.25;
        const pY = L.torsoH * (0.34 + t * 0.42);
        const pAz = (0.45 - t * 0.90);
        const pPos = torsoSpec.evalOuterSurfaceAt(pY, pAz, 0.016 * S);
        const pouchGeo = makeRoundedBox(0.026 * S, 0.044 * S, 0.020 * S, 0.006 * S, 2, 2.4);
        const pouch = makeMesh(`bandolier_pouch_${i + 1}`, pouchGeo, matLeather);
        pouch.position.set(pPos[0], pPos[1], pPos[2]);
        pouch.rotation.set(0, pAz, -0.58);
        trunk.torsoPivot.add(pouch);
        pouchGeo.dispose();

        const studGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.012 * S, 8);
        const stud = makeMesh(`bandolier_stud_${i + 1}`, studGeo, matBrass, false);
        stud.position.set(pPos[0], pPos[1] + 0.008 * S, pPos[2] + 0.008 * S);
        stud.rotation.x = Math.PI * 0.5;
        trunk.torsoPivot.add(stud);
        studGeo.dispose();
    }

    const obiKnotPos = torsoSpec.evalOuterSurfaceAt(0.10 * S, Math.PI, 0.006 * S);
    const obiKnotGeo = makeRoundedBox(0.092 * S, 0.056 * S, 0.036 * S, 0.014 * S, 2, 2.4);
    const obiKnot = makeMesh('obi_back_knot', obiKnotGeo, matSash);
    obiKnot.position.set(obiKnotPos[0], obiKnotPos[1], obiKnotPos[2]);
    trunk.torsoPivot.add(obiKnot);
    obiKnotGeo.dispose();

    const scrollGroup = new THREE.Group();
    scrollGroup.name = 'shinobi_back_scroll_group';
    const scrollBackPos = torsoSpec.evalOuterSurfaceAt(0.16 * S, Math.PI, 0.032 * S);
    scrollGroup.position.set(scrollBackPos[0], scrollBackPos[1], scrollBackPos[2]);
    scrollGroup.rotation.set(0, 0, -0.32);
    const scrollBodyGeo = makeLatheProfile([
        [0, -L.scrollLen * 0.5],
        [L.rScroll, -L.scrollLen * 0.5],
        [L.rScroll * 1.04, 0],
        [L.rScroll, L.scrollLen * 0.5],
        [0, L.scrollLen * 0.5]
    ], 14);
    const scrollBody = markNamedPart(makeMesh('shinobi_back_scroll', scrollBodyGeo, matScroll));
    scrollBody.rotation.z = Math.PI * 0.5;
    scrollGroup.add(scrollBody);
    scrollBodyGeo.dispose();

    for (const [idx, sgn] of [-1, 1].entries()) {
        const capGeo = makeLatheProfile([
            [0, -0.022 * S],
            [L.rScroll * 1.18, -0.020 * S],
            [L.rScroll * 1.22, 0],
            [L.rScroll * 0.85, 0.018 * S],
            [0, 0.022 * S]
        ], 12);
        const cap = makeMesh(`scroll_cap_${idx + 1}`, capGeo, matBrass);
        cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        cap.position.set(sgn * (L.scrollLen * 0.5 + 0.008 * S), 0, 0);
        scrollGroup.add(cap);
        capGeo.dispose();

        const bandGeo = new THREE.CylinderGeometry(L.rScroll * 1.09, L.rScroll * 1.09, 0.022 * S, 12);
        const band = makeMesh(`scroll_cord_${idx + 1}`, bandGeo, matSash);
        band.rotation.z = Math.PI * 0.5;
        band.position.set(sgn * L.scrollLen * 0.24, 0, 0);
        scrollGroup.add(band);
        bandGeo.dispose();
    }

    const sealGeo = makeRoundedBox(0.032 * S, 0.032 * S, 0.016 * S, 0.006 * S, 2, 2.4);
    const scrollSeal = makeMesh('scroll_seal_gem', sealGeo, matGem, false);
    scrollSeal.position.set(0, 0, -L.rScroll * 0.96);
    scrollSeal.rotation.z = Math.PI * 0.25;
    scrollGroup.add(scrollSeal);
    sealGeo.dispose();
    trunk.torsoPivot.add(scrollGroup);

    const gourdGeo = makeLatheProfile([
        [0, -0.055 * S],
        [L.rGourd * 0.88, -0.044 * S],
        [L.rGourd * 1.05, -0.012 * S],
        [L.rGourd * 0.62, 0.014 * S],
        [L.rGourd * 0.78, 0.036 * S],
        [L.rGourd * 0.34, 0.054 * S],
        [0, 0.058 * S]
    ], 12);
    const hipGourd = makeMesh('hip_smoke_gourd', gourdGeo, matLeather);
    hipGourd.position.set(pelvisW * 0.52, 0.01 * S, 0.01 * S);
    hipGourd.rotation.z = -0.18;
    trunk.hipsPivot.add(hipGourd);
    gourdGeo.dispose();

    const neckCollarGeo = makeLatheProfile([
        [0, 0],
        [0.072 * S, 0.004 * S],
        [0.068 * S, 0.048 * S],
        [0.058 * S, 0.056 * S],
        [0, 0.056 * S]
    ], 14);
    const neckCollar = makeMesh('shinobi_neck_collar', neckCollarGeo, matSuit);
    neckCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.024 * S), 0);
    trunk.upperTorsoHost.add(neckCollar);
    neckCollarGeo.dispose();

    const neckGeo = new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, isMasked ? matSuit : matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const headMesh = markNamedPart(makeMesh('shinobi_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye,
            irisColor: gemHex,
            pupilShape: 'round',
            highlightStyle: 'anime_dual',
            showLash: true,
            showEyelid: true,
            eyelidColor: pal.skin,
            skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot,
            azimuthDeg: sgn * 22,
            elevationDeg: -4,
            normalOffset: -L.rEye * 0.22
        });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: isMasked ? 'none' : roleProfile.noseStyle,
        mouthStyle: isMasked ? 'none' : 'stoic_line'
    });

    if (isMasked) {
        const maskGeo = makeCurvedPatch(L.headRx * 1.48, L.headH * 0.36, 0.016 * S, 1.85 / Math.max(0.08, L.headRx), 0.9 / Math.max(0.08, L.headH), { oval: 0.48, segX: 12, segY: 8 });
        const maskMesh = markNamedPart(makeMesh('shinobi_face_mask', maskGeo, matSuit));
        maskMesh.position.set(0, L.headH * 0.24, L.headRz * 0.96);
        maskMesh.rotation.x = 0.08;
        trunk.headPivot.add(maskMesh);
        maskGeo.dispose();

        const maskTrimGeo = makeCurvedPatch(L.headRx * 1.38, 0.018 * S, 0.014 * S, 1.85 / Math.max(0.08, L.headRx), 0.2, { segX: 10, segY: 2 });
        const maskTrim = makeMesh('shinobi_mask_trim', maskTrimGeo, matSash);
        maskTrim.position.set(0, L.headH * 0.39, L.headRz * 0.99);
        trunk.headPivot.add(maskTrim);
        maskTrimGeo.dispose();
    }

    const headbandGeo = makeLatheProfile([
        [L.headRx * 0.96, -0.028 * S],
        [L.headRx * 1.05, -0.026 * S],
        [L.headRx * 1.06, 0.026 * S],
        [L.headRx * 0.96, 0.028 * S]
    ], 20, [1.0, 1.0, L.headRz / Math.max(0.05, L.headRx)]);
    const headband = markNamedPart(makeMesh('shinobi_headband', headbandGeo, matSash));
    headband.position.set(0, L.headH * 0.61, 0);
    trunk.headPivot.add(headband);
    headbandGeo.dispose();

    const plateW = 0.14 * S;
    const plateH = 0.062 * S;
    const browPlateGeo = bakeConvexEdgeHighlight(makeCurvedPatch(plateW, plateH, 0.016 * S, 2.2 / Math.max(0.05, L.headRx), 0.35, { oval: 0.18, segX: 10, segY: 4 }), 0.14);
    const browPlate = markNamedPart(makeMesh('forehead_protector_plate', browPlateGeo, matMetal));
    browPlate.position.set(0, L.headH * 0.61, L.headRz * 1.06);
    trunk.headPivot.add(browPlate);
    browPlateGeo.dispose();

    mountSurfaceDecal('forehead_crest_decal', browPlate, crestDecalMat, [plateH * 0.78, plateH * 0.78], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.headPivot
    });

    for (const sgn of [-1, 1]) {
        const bRivetGeo = new THREE.CylinderGeometry(L.rRivet * 0.85, L.rRivet * 0.85, 0.012 * S, 8);
        const bRivet = makeMesh(`brow_rivet_${sgn > 0 ? 'l' : 'r'}`, bRivetGeo, matBrass, false);
        bRivet.rotation.x = Math.PI * 0.5;
        bRivet.position.set(sgn * plateW * 0.38, L.headH * 0.61, L.headRz * 1.07);
        trunk.headPivot.add(bRivet);
        bRivetGeo.dispose();
    }

    if (headgearStyle === 'shinobi_cowl') {
        const cowlGeo = makeHoodShell(L.headH, {
            style: 'assassin_cowl',
            faceOpenHalfWDeg: 52,
            faceTopElevDeg: 28,
            faceBotElevDeg: -38,
            browPeak: 0.014 * S,
            tailLength: 0.08 * S,
            neckDrapeDrop: 0.04 * S
        });
        const cowlMesh = markNamedPart(makeMesh('shinobi_cowl_hood', cowlGeo, matSuit));
        cowlMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(cowlMesh);
        cowlGeo.dispose();

        const underHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true, showCap: false });
        underHair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(underHair.group);
    } else if (headgearStyle === 'masked_topknot') {
        const topknot = buildStylizedHairstyle(L.headH, 'topknot', matHair, { claspMat: matBrass, hasTail: true });
        topknot.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(topknot.group);
    } else {
        const spikyHair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { hasAhoge: true });
        spikyHair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(spikyHair.group);

        for (const sgn of [-1, 1]) {
            const tailPts = [
                [0, L.headH * 0.60, -L.headRz * 1.02],
                [sgn * 0.045 * S, L.headH * 0.50, -L.headRz * 1.24],
                [sgn * 0.085 * S, L.headH * 0.36, -L.headRz * 1.38]
            ];
            const tailGeo = makeTaperedTube(tailPts, [0.016 * S, 0.018 * S, 0.010 * S], 10, 6, { profile: 'ribbon', aspect: 0.35 });
            trunk.headPivot.add(makeMesh(`headband_tail_${sgn > 0 ? 'l' : 'r'}`, tailGeo, matSash));
            tailGeo.dispose();
        }
    }

    let rightLeg = null;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSuit, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.005 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`tekko_bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

        const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.lowerArmLen * 0.56, 0.020 * S, 0.007 * S, 2, 2.4), 0.12);
        const guardMesh = makeMesh(`bracer_plate_${side}`, guardGeo, matMetal);
        guardMesh.position.set(sgn * 0.046 * S, -L.lowerArmLen * 0.48, 0.012 * S);
        arm.lowerAttachFrame.add(guardMesh);
        guardGeo.dispose();

        const wristRingGeo = new THREE.CylinderGeometry(0.048 * S, 0.048 * S, 0.014 * S, 10);
        const wristRing = makeMesh(`wrist_band_${side}`, wristRingGeo, matSash);
        wristRing.position.set(0, -L.lowerArmLen * 0.78, 0);
        arm.lowerAttachFrame.add(wristRing);
        wristRingGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.034 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.115 * S * (0.86 + pauldronsTier * 0.10);
            const pH = 0.125 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.020 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.65 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`sode_pauldron_${side}`, pGeo, matMetal));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.020 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const subGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.92, pH * 0.52, 0.016 * S, 2.6 / Math.max(0.05, pW), 1.0 / Math.max(0.05, pH), { oval: 0.55 }), 0.12);
                const subMesh = makeMesh(`sode_lower_plate_${side}`, subGeo, matSash);
                subMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.54);
                subMesh.position.set(sgn * (pW * 0.54), -0.028 * S, 0);
                pPivot.add(subMesh);
                subGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSuit, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0],
            isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        if (side === 'r') rightLeg = leg;

        const upperSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [-48, 48], y: [-24, 24], z: [-28, 28] } };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const shinWrapGeo = makeConformedLimbCuff(leg, {
            yStartFrac: 0.12, yEndFrac: 0.72, clearance: 0.013 * S, flareTop: 0.007 * S, flareBot: 0.004 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`kyahan_wrap_${side}`, shinWrapGeo, matLeather));
        shinWrapGeo.dispose();

        const kneePadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.062 * S, 0.026 * S, 0.012 * S, 2, 2.4), 0.12);
        const kneePad = makeMesh(`shinobi_knee_pad_${side}`, kneePadGeo, matMetal);
        kneePad.position.set(0, -0.022 * S, 0.058 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneePadGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matSuit, sole: matLeather, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    if (rightLeg) {
        const holsterWrapGeo = makeConformedLimbCuff(rightLeg, {
            segment: 'upper', yStartFrac: 0.34, yEndFrac: 0.62, clearance: 0.013 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
        });
        rightLeg.upperAttachFrame.add(makeMesh('thigh_holster_band', holsterWrapGeo, matSash));
        holsterWrapGeo.dispose();

        const holsterPouchGeo = makeRoundedBox(0.036 * S, 0.095 * S, 0.048 * S, 0.010 * S, 2, 2.4);
        const holsterPouch = markNamedPart(makeMesh('thigh_kunai_holster', holsterPouchGeo, matLeather));
        holsterPouch.position.set(-0.072 * S, -L.upperLegLen * 0.48, 0.010 * S);
        rightLeg.upperAttachFrame.add(holsterPouch);
        holsterPouchGeo.dispose();

        addSocket('thigh_holster_r', rightLeg.upperAttachFrame, [-0.088 * S, -L.upperLegLen * 0.46, 0.010 * S], [0, 0, -0.12], {
            accepts: ['weapon_melee']
        });
    }

    if (hasScarf) {
        buildHumanoidScarf(torsoSpec, trunk, matSash, {
            scale: S, side: 'l', cowlYFrac: 0.96, tailLen: 0.42 * S, tasselMat: matBrass
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear', 'ammo_quiver'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.54, 0.02 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_shinobi_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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