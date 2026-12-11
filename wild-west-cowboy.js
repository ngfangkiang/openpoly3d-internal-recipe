// Asset: wild_west_cowboy | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Frontier Cowboy with Stetson, Leather Vest, Bandolier, Spurs & Skinned Neckerchief
// Archetype: humanoid_character | Rig: biped_humanoid (lite_11 / standard_15)

export const meta = {
    id: 'wild_west_cowboy',
    name: 'Wild West Cowboy',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'cowboy', 'wild_west', 'gunslinger', 'vinyl_chibi'],
    region: ['north_america'],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'frontier_sheriff', options: ['frontier_sheriff', 'midnight_outlaw', 'desert_ranger'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'stetson_classic', options: ['stetson_classic', 'outlaw_masked', 'bare_head'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Frontier Sheriff', values: { colorway: 'frontier_sheriff', accentColor: '', buildWidth: 1.04, pauldronsTier: 1, headgearStyle: 'stetson_classic', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lean Rancher', values: { colorway: 'desert_ranger', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'bare_head', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Marshal Marshal', values: { colorway: 'frontier_sheriff', accentColor: '#FF9E2C', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'stetson_classic', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Midnight Outlaw', values: { colorway: 'midnight_outlaw', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'outlaw_masked', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Bandit', values: { colorway: 'desert_ranger', accentColor: '#FF9E2C', buildWidth: 0.94, pauldronsTier: 2, headgearStyle: 'outlaw_masked', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['frontier_revolver', 'western_riding_horse', 'saloon_swing_doors', 'sheriff_star_badge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeCurvedPatch, makeFeatherGeo, bakeConvexEdgeHighlight, makeVinylHead,
        mountPivotAtLocal, mountOnBounds, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['frontier_sheriff', 'midnight_outlaw', 'desert_ranger'], 'frontier_sheriff');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const headgearStyle = pick(options.headgearStyle, ['stetson_classic', 'outlaw_masked', 'bare_head'], 'stetson_classic');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        frontier_sheriff: {
            shirt: '#F5E8D0', vest: '#B57B48', leather: '#5A3A22', bandana: '#C93B4B',
            metal: '#D4A24C', skin: '#F4C6A8', hair: '#3B2820', rope: '#D8BA82', gem: '#FF9E2C'
        },
        midnight_outlaw: {
            shirt: '#6A7585', vest: '#343B46', leather: '#262A34', bandana: '#2F6FD6',
            metal: '#B8C4D0', skin: '#ECC0A2', hair: '#262A34', rope: '#A89B84', gem: '#00E5FF'
        },
        desert_ranger: {
            shirt: '#588262', vest: '#C89B62', leather: '#6E4726', bandana: '#D96B27',
            metal: '#E0AE48', skin: '#E8B692', hair: '#4A2E1B', rope: '#DFC58E', gem: '#FF9E2C'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.frontier_sheriff;
    const gemHex = resolveHex(accentColor, pal.gem);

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
        rEye: 0.065 * 0.42 * S
    });

    const matSkin = makeMat('mat_cowboy_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_cowboy_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matShirt = makeMat('mat_cowboy_shirt', 'primary_surface', { color: pal.shirt, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matVest = makeMat('mat_cowboy_vest', 'secondary_trim', { color: pal.vest, roughness: 0.76, metalness: 0.03, microKind: 'leather' });
    const matLeather = makeMat('mat_cowboy_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matBandana = makeMat('mat_cowboy_bandana', 'cloth_accent', { color: pal.bandana, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matRope = makeMat('mat_cowboy_rope', 'wood_natural', { color: pal.rope, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket' });
    const matHair = makeMat('mat_cowboy_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matMetal = makeMat('mat_cowboy_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matGem = makeMat('mat_cowboy_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalCanteen = makeCanvasDecal('decal_canteen_star', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOut = w * 0.44;
        ctx.fillStyle = '#4A2F1B';
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E8BE66';
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const ang = (i * Math.PI) / 5 - Math.PI * 0.5;
            const rad = i % 2 === 0 ? rOut * 0.62 : rOut * 0.26;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.52, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.frontier_sheriff;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_cowboy_shirt) matByName.mat_cowboy_shirt.color.set(p.shirt);
        if (matByName.mat_cowboy_vest) matByName.mat_cowboy_vest.color.set(p.vest);
        if (matByName.mat_cowboy_leather) matByName.mat_cowboy_leather.color.set(p.leather);
        if (matByName.mat_cowboy_bandana) matByName.mat_cowboy_bandana.color.set(p.bandana);
        if (matByName.mat_cowboy_rope) matByName.mat_cowboy_rope.color.set(p.rope);
        if (matByName.mat_cowboy_hair) matByName.mat_cowboy_hair.color.set(p.hair);
        if (matByName.mat_cowboy_metal) matByName.mat_cowboy_metal.color.set(p.metal);
        if (matByName.mat_cowboy_skin) matByName.mat_cowboy_skin.color.set(p.skin);
        if (matByName.mat_cowboy_gem) {
            matByName.mat_cowboy_gem.color.set(g);
            setDayEmissive(matByName.mat_cowboy_gem, g, 0.22);
            setNightEmissive(matByName.mat_cowboy_gem, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matShirt));
    trunk.torsoPivot.add(torsoMesh);

    const placketPts = [0.16, 0.25, 0.34];
    for (let i = 0; i < placketPts.length; i++) {
        const btnPos = torsoSpec.evalSurfaceAt(placketPts[i] * S, 0, 0.004 * S);
        const btnGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.010 * S, 8);
        const btn = makeMesh(`shirt_button_${i}`, btnGeo, matMetal, false);
        btn.rotation.x = Math.PI * 0.5;
        btn.position.set(btnPos[0], btnPos[1], btnPos[2]);
        trunk.torsoPivot.add(btn);
        btnGeo.dispose();
    }

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.06 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 44, lapelFlare: 0.014 * S, hemFlare: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('cowboy_vest', vestGeo, matVest)));
    vestGeo.dispose();

    const cinchBack = torsoSpec.evalOuterSurfaceAt(0.18 * S, Math.PI, 0.004 * S);
    const cinchStrapGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.016 * S, 0.006 * S, 2, 2.4);
    const cinchStrap = makeMesh('vest_back_cinch', cinchStrapGeo, matLeather, false);
    cinchStrap.position.set(cinchBack[0], cinchBack[1], cinchBack[2]);
    trunk.torsoPivot.add(cinchStrap);
    cinchStrapGeo.dispose();

    const cinchBuckleGeo = makeRoundedBox(0.032 * S, 0.034 * S, 0.020 * S, 0.006 * S, 2, 2.5);
    const cinchBuckle = makeMesh('vest_back_buckle', cinchBuckleGeo, matMetal, false);
    cinchBuckle.position.set(cinchBack[0], cinchBack[1], cinchBack[2] - 0.006 * S);
    trunk.torsoPivot.add(cinchBuckle);
    cinchBuckleGeo.dispose();

    const starPts = [];
    for (let i = 0; i < 10; i++) {
        const ang = (i * Math.PI) / 5 + Math.PI * 0.5;
        const r = i % 2 === 0 ? 0.036 * S : 0.015 * S;
        starPts.push([Math.cos(ang) * r, Math.sin(ang) * r]);
    }
    const badgePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0.52, 0.005 * S);
    const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.010 * S, 0.0025 * S, { bevelSegments: 2 }), 0.14);
    const sheriffStar = markNamedPart(makeMesh('sheriff_star_badge', starGeo, matMetal, false));
    sheriffStar.position.set(badgePos[0], trunk.toUpperTorsoY(badgePos[1]), badgePos[2]);
    sheriffStar.rotation.y = 0.42;
    trunk.upperTorsoHost.add(sheriffStar);
    starGeo.dispose();

    const starGemGeo = new THREE.SphereGeometry(0.010 * S, 10, 8);
    const starGem = makeMesh('sheriff_star_gem', starGemGeo, matGem, false);
    starGem.position.set(0, 0, 0.008 * S);
    sheriffStar.add(starGem);
    starGemGeo.dispose();

    const bandStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.88, 0.006 * S);
    const bandEnd = torsoSpec.evalOuterSurfaceAt(0.12 * S, -1.10, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, bandStart, bandEnd, {
        mode: 'cross_chest', clearance: 0.016 * S, strapWidth: 0.034 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('chest_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const t = 0.24 + i * 0.17;
        const yShell = L.torsoH * (0.86 - t * 0.64);
        const angShell = 0.72 - t * 1.56;
        const pShell = torsoSpec.evalOuterSurfaceAt(yShell, angShell, 0.018 * S);
        const shellGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.032 * S, 8);
        const shellMesh = makeMesh(`bandolier_shell_${i}`, shellGeo, matMetal, false);
        shellMesh.position.set(pShell[0], pShell[1], pShell[2]);
        shellMesh.rotation.set(0.18, angShell * 0.75, -0.58);
        trunk.torsoPivot.add(shellMesh);
        shellGeo.dispose();
    }

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, 0.13 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('cowboy_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.085 * S, 0, 0.004 * S);
    const buckleFrameGeo = makeRoundedBox(0.078 * S, 0.056 * S, 0.022 * S, 0.012 * S, 2, 2.5);
    const buckleFrame = markNamedPart(makeMesh('belt_buckle_frame', buckleFrameGeo, matMetal, false));
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.034 * S, 0.024 * S, 0.012 * S, 0.006 * S, 2, 2.4);
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(0, 0, 0.010 * S);
    buckleFrame.add(buckleGem);
    buckleGemGeo.dispose();

    const pouchGroup = makeGroup('hip_pouch_l_group');
    pouchGroup.position.set(pelvisW * 0.50, 0.02 * S, 0.01 * S);
    pouchGroup.rotation.z = -0.10;
    trunk.hipsPivot.add(pouchGroup);
    const pouchBodyGeo = makeRoundedBox(0.056 * S, 0.095 * S, 0.088 * S, 0.016 * S, 2, 2.4);
    pouchGroup.add(makeMesh('belt_pouch_l', pouchBodyGeo, matLeather));
    pouchBodyGeo.dispose();
    const pouchFlapGeo = makeRoundedBox(0.064 * S, 0.046 * S, 0.094 * S, 0.014 * S, 2, 2.4);
    const pouchFlap = makeMesh('belt_pouch_flap_l', pouchFlapGeo, matVest);
    pouchFlap.position.set(0.004 * S, 0.026 * S, 0);
    pouchGroup.add(pouchFlap);
    pouchFlapGeo.dispose();
    const pouchClaspGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.012 * S, 8);
    const pouchClasp = makeMesh('belt_pouch_clasp_l', pouchClaspGeo, matMetal, false);
    pouchClasp.rotation.z = Math.PI * 0.5;
    pouchClasp.position.set(0.036 * S, 0.008 * S, 0);
    pouchGroup.add(pouchClasp);
    pouchClaspGeo.dispose();

    const holsterGroup = makeGroup('hip_holster_r_group');
    holsterGroup.position.set(-pelvisW * 0.50, -0.025 * S, 0.02 * S);
    holsterGroup.rotation.set(0.14, 0, 0.12);
    trunk.hipsPivot.add(holsterGroup);
    const holsterBodyGeo = makeRoundedBox(0.052 * S, 0.155 * S, 0.076 * S, 0.016 * S, 2, 2.3, 0.68);
    holsterGroup.add(markNamedPart(makeMesh('hip_holster_r', holsterBodyGeo, matLeather)));
    holsterBodyGeo.dispose();
    const holsterCollarGeo = makeRoundedBox(0.060 * S, 0.032 * S, 0.084 * S, 0.010 * S, 2, 2.4);
    const holsterCollar = makeMesh('holster_collar_r', holsterCollarGeo, matVest);
    holsterCollar.position.set(0, 0.062 * S, 0);
    holsterGroup.add(holsterCollar);
    holsterCollarGeo.dispose();
    const holsterConchoGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.012 * S, 10);
    const holsterConcho = makeMesh('holster_concho_r', holsterConchoGeo, matMetal, false);
    holsterConcho.rotation.z = Math.PI * 0.5;
    holsterConcho.position.set(-0.028 * S, 0.025 * S, 0.008 * S);
    holsterGroup.add(holsterConcho);
    holsterConchoGeo.dispose();

    const lassoPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        lassoPts.push([Math.cos(a) * 0.068 * S, Math.sin(a) * 0.086 * S, Math.sin(a * 2) * 0.008 * S]);
    }
    const lassoGeo = makeTaperedTube(lassoPts, 0.015 * S, 24, 8, { closed: true });
    const lassoMesh = markNamedPart(makeMesh('hip_lasso_coil', lassoGeo, matRope));
    lassoMesh.position.set(-pelvisW * 0.36, -0.01 * S, -(pelvisD * 0.52 + 0.015 * S));
    lassoMesh.rotation.set(0.12, -0.45, 0.08);
    trunk.hipsPivot.add(lassoMesh);
    lassoGeo.dispose();

    const lassoTieGeo = makeRoundedBox(0.036 * S, 0.028 * S, 0.044 * S, 0.008 * S, 2, 2.4);
    const lassoTie = makeMesh('hip_lasso_tie', lassoTieGeo, matLeather, false);
    lassoTie.position.set(-pelvisW * 0.36, 0.068 * S, -(pelvisD * 0.52 + 0.012 * S));
    trunk.hipsPivot.add(lassoTie);
    lassoTieGeo.dispose();

    const canteenGroup = makeGroup('back_canteen_group');
    canteenGroup.position.set(pelvisW * 0.34, 0.02 * S, -(pelvisD * 0.50 + 0.026 * S));
    canteenGroup.rotation.set(-0.08, 0.36, -0.14);
    trunk.hipsPivot.add(canteenGroup);
    const canteenGeo = new THREE.CylinderGeometry(0.062 * S, 0.062 * S, 0.044 * S, 16);
    canteenGeo.rotateX(Math.PI * 0.5);
    const canteenBody = markNamedPart(makeMesh('back_canteen_body', canteenGeo, matVest));
    canteenGroup.add(canteenBody);
    canteenGeo.dispose();
    mountSurfaceDecal('canteen_star_emblem', canteenBody, decalCanteen, [0.096 * S, 0.096 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045
    });
    const canteenCapGeo = new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.032 * S, 10);
    const canteenCap = makeMesh('back_canteen_cap', canteenCapGeo, matMetal, false);
    canteenCap.position.set(0, 0.068 * S, 0);
    canteenGroup.add(canteenCap);
    canteenCapGeo.dispose();

    const neckGeo = new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const collarPts = [];
    for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        collarPts.push([Math.sin(a) * 0.072 * S, 0, Math.cos(a) * 0.070 * S]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.016 * S, 20, 8, { closed: true, profile: 'strap' });
    const collarMesh = makeMesh('shirt_collar', collarGeo, matShirt);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.005 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    buildHumanoidScarf(torsoSpec, trunk, matBandana, { scale: S, side: 'l', tasselMat: matMetal });

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: L.rEye, irisColor: gemHex, showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22 });
        const blushGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
        blushGeo.scale(1.35, 0.72, 0.45);
        const blush = makeMesh(`cheek_blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();
    }

    const stachePts = [
        [-0.078 * S, -0.018 * S, -0.016 * S],
        [-0.042 * S, 0.002 * S, 0.004 * S],
        [0, 0.008 * S, 0.010 * S],
        [0.042 * S, 0.002 * S, 0.004 * S],
        [0.078 * S, -0.018 * S, -0.016 * S]
    ];
    const stacheGeo = makeTaperedTube(stachePts, [0.007 * S, 0.018 * S, 0.015 * S, 0.018 * S, 0.007 * S], 16, 8);
    const mustacheMesh = makeMesh('cowboy_mustache', stacheGeo, matHair, false);
    mustacheMesh.position.set(0, L.headH * 0.30, L.headRz * 0.96);
    trunk.headPivot.add(mustacheMesh);
    stacheGeo.dispose();

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle === 'none' ? 'broad_veteran' : roleProfile.noseStyle,
        mouthStyle: headgearStyle === 'outlaw_masked' ? 'none' : 'stoic_line',
        extraFeatureMeshes: [{ mesh: mustacheMesh, partRole: 'beard' }]
    });

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        underHelmet: headgearStyle !== 'bare_head',
        hasAhoge: headgearStyle === 'bare_head'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle !== 'bare_head') {
        const hatGroup = makeGroup('cowboy_stetson_group');
        hatGroup.position.set(0, L.headH * 0.80, -0.010 * S);
        hatGroup.rotation.set(-0.08, 0, 0.055);
        trunk.headPivot.add(hatGroup);

        const brimProfile = [
            [0, -0.012 * S],
            [0.19 * S, -0.014 * S],
            [0.27 * S, -0.006 * S],
            [0.34 * S, 0.020 * S],
            [0.365 * S, 0.036 * S],
            [0.350 * S, 0.044 * S],
            [0.28 * S, 0.014 * S],
            [0.19 * S, 0.008 * S],
            [0, 0.008 * S]
        ];
        const brimGeo = makeLatheProfile(brimProfile, 28, [1.04, 1.0, 1.16]);
        hatGroup.add(markNamedPart(makeMesh('stetson_brim', brimGeo, matVest)));
        brimGeo.dispose();

        const crownGeo = makeRoundedBox(0.265 * S, 0.19 * S, 0.305 * S, 0.056 * S, 3, 2.3, 0.82);
        const crownMesh = markNamedPart(makeMesh('stetson_crown', crownGeo, matVest));
        crownMesh.position.set(0, 0.086 * S, 0);
        hatGroup.add(crownMesh);
        crownGeo.dispose();

        for (const sgn of [-1, 1]) {
            const ridgeGeo = makeRoundedBox(0.055 * S, 0.044 * S, 0.21 * S, 0.018 * S, 2, 2.3);
            const ridge = makeMesh(`stetson_crown_ridge_${sgn > 0 ? 'l' : 'r'}`, ridgeGeo, matVest);
            ridge.position.set(sgn * 0.058 * S, 0.168 * S, 0);
            ridge.rotation.z = -sgn * 0.18;
            hatGroup.add(ridge);
            ridgeGeo.dispose();
        }

        const bandPts = [];
        for (let i = 0; i < 20; i++) {
            const a = (i / 20) * Math.PI * 2;
            bandPts.push([Math.sin(a) * 0.140 * S, 0.026 * S, Math.cos(a) * 0.160 * S]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.016 * S, 28, 8, { closed: true, profile: 'strap' });
        hatGroup.add(makeMesh('stetson_band', bandGeo, matLeather));
        bandGeo.dispose();

        const hatBuckleGeo = makeRoundedBox(0.028 * S, 0.032 * S, 0.018 * S, 0.006 * S, 2, 2.5);
        const hatBuckle = makeMesh('stetson_buckle', hatBuckleGeo, matMetal, false);
        hatBuckle.position.set(0.118 * S, 0.028 * S, 0.095 * S);
        hatBuckle.rotation.y = 0.78;
        hatGroup.add(hatBuckle);
        hatBuckleGeo.dispose();

        const featherGeo = makeFeatherGeo(0.135 * S, 0.040 * S, 0.008 * S, { side: 'l', style: 'avian_organic' });
        const featherMesh = makeMesh('stetson_feather', featherGeo, matBandana, false);
        featherMesh.position.set(0.132 * S, 0.036 * S, 0.015 * S);
        featherMesh.rotation.set(-0.92, 0.35, -0.28);
        hatGroup.add(featherMesh);
        featherGeo.dispose();
    }

    if (headgearStyle === 'outlaw_masked') {
        const maskGeo = makeCurvedPatch(0.24 * S, 0.145 * S, 0.014 * S, 5.2 / Math.max(0.05, 0.24 * S), 1.4 / Math.max(0.05, 0.145 * S), { oval: 0.55 });
        const maskMesh = markNamedPart(makeMesh('outlaw_bandana_mask', maskGeo, matBandana));
        maskMesh.position.set(0, L.headH * 0.27, L.headRz * 1.03);
        maskMesh.rotation.x = 0.14;
        trunk.headPivot.add(maskMesh);
        maskGeo.dispose();

        const knotGeo = makeRoundedBox(0.042 * S, 0.034 * S, 0.034 * S, 0.012 * S, 2, 2.4);
        const maskKnot = makeMesh('outlaw_mask_knot', knotGeo, matBandana, false);
        maskKnot.position.set(0, L.headH * 0.28, -(L.headRz * 1.02));
        trunk.headPivot.add(maskKnot);
        knotGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matShirt, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`wrist_cuff_${side}`, cuffGeo, matLeather));
        cuffGeo.dispose();

        const studGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.012 * S, 8);
        const cuffStud = makeMesh(`wrist_stud_${side}`, studGeo, matMetal, false);
        cuffStud.rotation.z = Math.PI * 0.5;
        cuffStud.position.set(sgn * 0.056 * S, -L.lowerArmLen * 0.62, 0);
        arm.lowerAttachFrame.add(cuffStud);
        studGeo.dispose();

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
                sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, pauldronsTier >= 3 ? matLeather : matVest);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const trimGeo = makeRoundedBox(0.034 * S, 0.018 * S, 0.034 * S, 0.006 * S, 2, 2.5);
                const trimStud = makeMesh(`pauldron_concho_${side}`, trimGeo, matMetal, false);
                trimStud.position.set(sgn * (pW * 0.44), 0.036 * S, 0);
                pPivot.add(trimStud);
                trimGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const chapGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.16, yEndFrac: 0.88, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.012 * S
        });
        leg.upperAttachFrame.add(makeMesh(`leather_chap_${side}`, chapGeo, matVest));
        chapGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        const bootHost = footPivot ?? leg.lowerAttachFrame;
        const boot = buildStylizedBoot(side, bootHost, { leather: matLeather, sole: matHair, hardware: matMetal }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
        if (boot && boot.sole) {
            const spurGroup = makeGroup(`boot_spur_${side}_group`);
            const yokeGeo = makeRoundedBox(0.072 * S, 0.016 * S, 0.036 * S, 0.006 * S, 2, 2.4);
            spurGroup.add(makeMesh(`spur_yoke_${side}`, yokeGeo, matMetal, false));
            yokeGeo.dispose();
            const rowelGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.008 * S, 8);
            rowelGeo.rotateZ(Math.PI * 0.5);
            const rowel = makeMesh(`spur_rowel_${side}`, rowelGeo, matMetal, false);
            rowel.position.set(0, 0, -0.024 * S);
            spurGroup.add(rowel);
            rowelGeo.dispose();
            mountOnBounds(spurGroup, boot.sole, '-z', 0.008 * S, [0, 0.016 * S, 0], bootHost);
        }
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_holster_r', trunk.hipsPivot, [-pelvisW * 0.52, -0.02 * S, 0.02 * S], [0, 0, 0], {
        accepts: ['weapon_ranged', 'tool']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.52, 0.01 * S, 0.01 * S], [0, 0, 0], {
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