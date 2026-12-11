// Asset: baseball_player_slugger | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi baseball slugger with 3 headgear modes (cap, batting helmet, catcher mask),
// 3 gear tiers, asymmetric batting glove/elbow guard/hip towel, and stadium night-game LEDs.

export const meta = {
    id: 'baseball_player_slugger',
    name: 'Baseball Player Slugger',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'baseball', 'athlete', 'sports', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'home_pinstripe', options: ['home_pinstripe', 'away_navy', 'crimson_slugger'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.20, step: 0.06 },
        headgearStyle: { type: 'select', group: 'structure', default: 'batting_helmet', options: ['baseball_cap', 'batting_helmet', 'catcher_mask'] },
        gearTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Home Slugger', values: { colorway: 'home_pinstripe', accentColor: '', buildWidth: 1.04, headgearStyle: 'batting_helmet', gearTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Rookie Shortstop', values: { colorway: 'home_pinstripe', accentColor: '', buildWidth: 0.90, headgearStyle: 'baseball_cap', gearTier: 1, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Power Catcher', values: { colorway: 'crimson_slugger', accentColor: '', buildWidth: 1.20, headgearStyle: 'catcher_mask', gearTier: 3, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night Game All-Star', values: { colorway: 'away_navy', accentColor: '#00E5FF', buildWidth: 1.04, headgearStyle: 'baseball_cap', gearTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Away Cleanup', values: { colorway: 'away_navy', accentColor: '#FF9E2C', buildWidth: 1.12, headgearStyle: 'batting_helmet', gearTier: 3, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['baseball_ash_bat', 'leather_pitcher_glove', 'stadium_dugout_bench', 'baseball_scoreboard_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, mountPivotAtLocal,
        makeHelmetShell, makeHelmetVisor, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, evalVinylHeadPoint, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['home_pinstripe', 'away_navy', 'crimson_slugger'], 'home_pinstripe');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.20, 1.04);
    const headgearStyle = pick(options.headgearStyle, ['baseball_cap', 'batting_helmet', 'catcher_mask'], 'batting_helmet');
    const gearTier = clampInt(options.gearTier, 1, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, headgearStyle, gearTier, nightMode, scale: S });

    const PALETTES = {
        home_pinstripe: {
            jersey: '#F2EFE6', pants: '#EAE6DC', primary: '#1E3A6D', secondary: '#C93B4B',
            leather: '#8A4F28', skin: '#F4C6A8', hair: '#3B2820', metal: '#B8C4D0', led: '#FF9E2C'
        },
        away_navy: {
            jersey: '#2A3B5C', pants: '#D6DBE2', primary: '#1C2538', secondary: '#E0A63A',
            leather: '#5A3A22', skin: '#EFC09F', hair: '#262A34', metal: '#D4A24C', led: '#00E5FF'
        },
        crimson_slugger: {
            jersey: '#B82E3A', pants: '#EFECE4', primary: '#242936', secondary: '#F2C94C',
            leather: '#6E4020', skin: '#F2C1A0', hair: '#2E221D', metal: '#C6D0DC', led: '#FF3B6B'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.home_pinstripe;
    const ledHex = resolveHex(accentColor, pal.led);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.196 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_bb_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matJersey = makeMat('mat_bb_jersey', 'cloth_accent', { color: pal.jersey, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matPants = makeMat('mat_bb_pants', 'primary_surface', { color: pal.pants, roughness: 0.85, metalness: 0.02, microKind: 'cloth_fold' });
    const matPrimary = makeMat('mat_bb_primary', 'secondary_trim', { color: pal.primary, roughness: 0.78, metalness: 0.03, microKind: 'cloth_fold' });
    const matSecondary = makeMat('mat_bb_secondary', 'cloth_accent', { color: pal.secondary, roughness: 0.72, metalness: 0.04 });
    const matHelmet = makeMat('mat_bb_helmet', 'primary_surface', { color: pal.primary, roughness: 0.22, metalness: 0.08, clearcoat: 0.65, clearcoatRoughness: 0.18 });
    const matLeather = makeMat('mat_bb_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matHair = makeMat('mat_bb_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matMetal = makeMat('mat_bb_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.35 });
    const matDarkRubber = makeMat('mat_bb_rubber', 'secondary_trim', { color: '#242830', roughness: 0.82, metalness: 0.04, microKind: 'rubber' });
    const matVisor = makeMat('mat_bb_visor', 'glass_clear', { color: '#2C3A4E', roughness: 0.12, metalness: 0.35, transparent: true, opacity: 0.58, depthWrite: false });
    const matLed = makeMat('mat_bb_led', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.12,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.22, nightEmissive: ledHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalFrontMat = makeCanvasDecal('mat_bb_decal_front', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.primary;
        ctx.font = 'bold 118px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SLUGGERS', w * 0.5, h * 0.42, w * 0.86);
        ctx.strokeStyle = pal.secondary;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.moveTo(w * 0.14, h * 0.68);
        ctx.quadraticCurveTo(w * 0.52, h * 0.56, w * 0.86, h * 0.72);
        ctx.stroke();
        ctx.fillStyle = pal.secondary;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.82, 22, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 512, height: 256, roughness: 0.82 });

    const decalBackMat = makeCanvasDecal('mat_bb_decal_back', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.primary;
        ctx.font = 'bold 62px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SLUGGER', w * 0.5, h * 0.22, w * 0.82);
        ctx.fillStyle = pal.secondary;
        ctx.strokeStyle = pal.primary;
        ctx.lineWidth = 12;
        ctx.font = 'bold 210px sans-serif';
        ctx.strokeText('42', w * 0.5, h * 0.66, w * 0.76);
        ctx.fillText('42', w * 0.5, h * 0.66, w * 0.76);
    }, { width: 512, height: 512, roughness: 0.82 });

    const decalCapMat = makeCanvasDecal('mat_bb_decal_cap', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.secondary;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 136px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('S', w * 0.5, h * 0.52, w * 0.58);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.52 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.home_pinstripe;
        const g = rHex(applied.accentColor, p.led);
        if (matByName.mat_bb_jersey) matByName.mat_bb_jersey.color.set(p.jersey);
        if (matByName.mat_bb_pants) matByName.mat_bb_pants.color.set(p.pants);
        if (matByName.mat_bb_primary) matByName.mat_bb_primary.color.set(p.primary);
        if (matByName.mat_bb_secondary) matByName.mat_bb_secondary.color.set(p.secondary);
        if (matByName.mat_bb_helmet) matByName.mat_bb_helmet.color.set(p.primary);
        if (matByName.mat_bb_leather) matByName.mat_bb_leather.color.set(p.leather);
        if (matByName.mat_bb_metal) matByName.mat_bb_metal.color.set(p.metal);
        if (matByName.mat_bb_led) {
            matByName.mat_bb_led.color.set(g);
            setDayEmissive(matByName.mat_bb_led, g, 0.22);
            setNightEmissive(matByName.mat_bb_led, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matPants);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    for (const sgn of [-1, 1]) {
        const pocketGeo = makeRoundedBox(0.072 * S, 0.068 * S, 0.016 * S, 0.008 * S, 2, 2.3);
        const pocket = makeMesh(`back_pocket_${sgn > 0 ? 'l' : 'r'}`, pocketGeo, matPants);
        pocket.position.set(sgn * (pelvisW * 0.24), 0.025 * S, -(pelvisD * 0.5 - 0.002 * S));
        trunk.hipsPivot.add(pocket);
        pocketGeo.dispose();
    }

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matPrimary));
    trunk.torsoPivot.add(torsoMesh);

    const jerseyGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 18, lapelFlare: 0.008 * S, hemFlare: 0.016 * S
    });
    const jerseyMesh = markNamedPart(makeMesh('char_jersey', jerseyGeo, matJersey));
    trunk.torsoPivot.add(jerseyMesh);
    jerseyGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const btnY = (0.14 + i * 0.068) * S;
        const pBtn = torsoSpec.evalOuterSurfaceAt(btnY, 0, 0.002 * S);
        const rBtn = 0.0095 * S;
        const btnGeo = new THREE.CylinderGeometry(rBtn, rBtn, 0.008 * S, 8);
        const btn = makeMesh(`jersey_btn_${i}`, btnGeo, matSecondary, false);
        btn.rotation.x = Math.PI * 0.5;
        btn.position.set(pBtn[0], pBtn[1], pBtn[2]);
        trunk.torsoPivot.add(btn);
        btnGeo.dispose();
    }

    let frontDecalHost = jerseyMesh;
    if (gearTier >= 3) {
        const chestProtGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.34, L.torsoH * 0.93, {
            isArmorPlate: true, clearance: 0.010 * S, thickness: 0.020 * S
        });
        const chestProt = markNamedPart(makeMesh('catcher_chest_protector', chestProtGeo, matPrimary));
        chestProt.position.set(0, trunk.toUpperTorsoY(0), 0);
        trunk.upperTorsoHost.add(chestProt);
        chestProtGeo.dispose();
        frontDecalHost = chestProt;

        for (let r = 0; r < 3; r++) {
            const ribY = L.torsoH * (0.44 + r * 0.14);
            const pRib = torsoSpec.evalOuterSurfaceAt(ribY, 0, 0.004 * S);
            const ribGeo = makeRoundedBox(L.torsoW * 0.62, 0.036 * S, 0.024 * S, 0.010 * S, 2, 2.4);
            const ribMesh = makeMesh(`catcher_rib_pad_${r}`, ribGeo, matSecondary);
            ribMesh.position.set(0, trunk.toUpperTorsoY(pRib[1]), pRib[2] - 0.004 * S);
            trunk.upperTorsoHost.add(ribMesh);
            ribGeo.dispose();
        }
    }

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.045 * S, 0.115 * S, { overOuterGarment: true, thickness: 0.015 * S });
    trunk.torsoPivot.add(makeMesh('char_belt', beltGeo, matLeather));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.08 * S, 0, 0.003 * S);
    const buckleFrameGeo = makeRoundedBox(0.062 * S, 0.052 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matMetal, false);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleCoreGeo = makeRoundedBox(0.032 * S, 0.024 * S, 0.012 * S, 0.004 * S, 2, 2.4);
    const buckleCore = makeMesh('belt_buckle_led', buckleCoreGeo, matLed, false);
    buckleCore.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.008 * S);
    trunk.torsoPivot.add(buckleCore);
    buckleCoreGeo.dispose();

    for (const [idx, ang] of [-0.62, 0.62, Math.PI].entries()) {
        const lp = torsoSpec.evalOuterSurfaceAt(0.08 * S, ang, 0.002 * S);
        const loopGeo = makeRoundedBox(0.020 * S, 0.078 * S, 0.018 * S, 0.005 * S, 2, 2.2);
        const loopMesh = makeMesh(`belt_loop_${idx}`, loopGeo, matPants, false);
        loopMesh.position.set(lp[0], lp[1], lp[2]);
        loopMesh.rotation.y = ang;
        trunk.torsoPivot.add(loopMesh);
        loopGeo.dispose();
    }

    if (gearTier >= 2) {
        const towelAnchor = torsoSpec.evalOuterSurfaceAt(0.065 * S, -Math.PI * 0.48, 0.006 * S);
        const towelPts = [
            [towelAnchor[0], towelAnchor[1] + 0.01 * S, towelAnchor[2]],
            [towelAnchor[0] - 0.024 * S, towelAnchor[1] - 0.075 * S, towelAnchor[2] - 0.008 * S],
            [towelAnchor[0] - 0.032 * S, towelAnchor[1] - 0.165 * S, towelAnchor[2] - 0.018 * S]
        ];
        const towelGeo = makeTaperedTube(towelPts, [0.020 * S, 0.032 * S, 0.038 * S], 10, 8, {
            profile: 'ribbon', aspect: 0.34, normalHint: [1, 0, 0]
        });
        trunk.torsoPivot.add(markNamedPart(makeMesh('hip_towel_r', towelGeo, matSecondary)));
        towelGeo.dispose();
    }

    if (gearTier < 3) {
        mountSurfaceDecal('chest_team_decal', frontDecalHost, decalFrontMat, [0.22 * S, 0.11 * S], {
            face: '+z', surfaceOffset: 0.005, conformToSurface: 'auto', offsetUV: [0, 0.06 * S]
        });
    }
    mountSurfaceDecal('back_number_decal', jerseyMesh, decalBackMat, [0.21 * S, 0.21 * S], {
        face: '-z', surfaceOffset: 0.005, conformToSurface: 'auto', offsetUV: [0, 0.04 * S]
    });

    const neckGeo = new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [0.078 * S, 0], [0.082 * S, 0.020 * S], [0.072 * S, 0.044 * S], [0.058 * S, 0.046 * S], [0, 0.046 * S]
    ], 16);
    const collarMesh = makeMesh('undershirt_collar', collarGeo, matPrimary);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pal.primary, highlightStyle: 'anime_dual', showLash: true, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const ebGeo = makeRoundedBox(0.048 * S, 0.016 * S, 0.008 * S, 0.003 * S, 2, 2.2);
        const ebMesh = makeMesh(`eyeblack_${sgn > 0 ? 'l' : 'r'}`, ebGeo, matDarkRubber, false);
        snapToSurface(ebMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 26, elevationDeg: -14, normalOffset: 0.001 * S });
        ebGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: 'sculpted_cavity'
    });

    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'baseball_cap') {
        const capCfg = { style: 'dome_helm', expand: 1.045, crownExpand: 1.07, frontCutRatio: 0.24, sideCutRatio: 0.16, backCutRatio: 0.10, wallThick: 0.012 * S };
        const capGeo = makeHelmetShell(L.headH, capCfg);
        const capMesh = markNamedPart(makeMesh('baseball_cap_crown', capGeo, matPrimary));
        capMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(capMesh);
        capGeo.dispose();

        const brimGeo = makeCurvedPatch(0.24 * S, 0.16 * S, 0.014 * S, 2.1 / (0.24 * S), 0.25 / (0.16 * S), { segX: 12, segY: 6, oval: 0.88 });
        const brimMesh = makeMesh('baseball_cap_brim', brimGeo, matSecondary);
        const pBrow = evalVinylHeadPoint(L.headH, 0, 22, 0.012 * S);
        brimMesh.position.set(0, L.headH * 0.46 + pBrow[1] - 0.006 * S, pBrow[2] + 0.064 * S);
        brimMesh.rotation.set(-Math.PI * 0.5 + 0.12, 0, 0);
        trunk.headPivot.add(brimMesh);
        brimGeo.dispose();

        const topBtnGeo = new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.016 * S, 10);
        const topBtn = makeMesh('cap_top_button', topBtnGeo, matSecondary, false);
        const pTop = evalVinylHeadPoint(L.headH, 0, 90, 0.024 * S);
        topBtn.position.set(0, L.headH * 0.46 + pTop[1], 0);
        trunk.headPivot.add(topBtn);
        topBtnGeo.dispose();

        const snapPos = evalVinylHeadPoint(L.headH, 180, 12, 0.014 * S);
        const snapGeo = makeRoundedBox(0.095 * S, 0.026 * S, 0.016 * S, 0.006 * S, 2, 2.2);
        const snapMesh = makeMesh('cap_back_snap', snapGeo, matSecondary, false);
        snapMesh.position.set(0, L.headH * 0.46 + snapPos[1], snapPos[2]);
        trunk.headPivot.add(snapMesh);
        snapGeo.dispose();

        mountSurfaceDecal('cap_front_logo', capMesh, decalCapMat, [0.092 * S, 0.092 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto', offsetUV: [0, 0.018 * S]
        });
    } else if (headgearStyle === 'batting_helmet') {
        const helmCfg = { style: 'dome_helm', expand: 1.075, crownExpand: 1.095, frontCutRatio: 0.22, sideCutRatio: 0.04, backCutRatio: -0.14, wallThick: 0.018 * S };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('batting_helmet_shell', helmGeo, matHelmet));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const billGeo = makeCurvedPatch(0.25 * S, 0.145 * S, 0.016 * S, 2.2 / (0.25 * S), 0.20 / (0.145 * S), { segX: 12, segY: 6, oval: 0.86 });
        const billMesh = makeMesh('batting_helmet_bill', billGeo, matHelmet);
        const pBrow = evalVinylHeadPoint(L.headH, 0, 22, 0.020 * S);
        billMesh.position.set(0, L.headH * 0.46 + pBrow[1] - 0.004 * S, pBrow[2] + 0.058 * S);
        billMesh.rotation.set(-Math.PI * 0.5 + 0.14, 0, 0);
        trunk.headPivot.add(billMesh);
        billGeo.dispose();

        const flapGeo = makeCurvedPatch(0.115 * S, 0.135 * S, 0.016 * S, 1.4 / (0.115 * S), 1.6 / (0.135 * S), { segX: 8, segY: 8, oval: 0.78 });
        const flapMesh = markNamedPart(makeMesh('helmet_ear_flap_l', flapGeo, matHelmet));
        const pEarL = evalVinylHeadPoint(L.headH, 86, -12, 0.020 * S);
        flapMesh.position.set(pEarL[0] + 0.006 * S, L.headH * 0.46 + pEarL[1], pEarL[2] + 0.022 * S);
        flapMesh.rotation.set(0, Math.PI * 0.5 + 0.12, -0.08);
        trunk.headPivot.add(flapMesh);
        flapGeo.dispose();

        for (const sgn of [-1, 1]) {
            const pVent = evalVinylHeadPoint(L.headH, sgn * 32, 66, 0.028 * S);
            const ventGeo = makeRoundedBox(0.024 * S, 0.012 * S, 0.044 * S, 0.004 * S, 2, 2.2);
            const ventMesh = makeMesh(`helmet_vent_${sgn > 0 ? 'l' : 'r'}`, ventGeo, matDarkRubber, false);
            ventMesh.position.set(pVent[0], L.headH * 0.46 + pVent[1], pVent[2]);
            ventMesh.rotation.set(0.28, sgn * 0.18, -sgn * 0.32);
            trunk.headPivot.add(ventMesh);
            ventGeo.dispose();
        }

        const pRearStripe = evalVinylHeadPoint(L.headH, 180, 14, 0.024 * S);
        const stripeGeo = makeRoundedBox(0.046 * S, 0.095 * S, 0.014 * S, 0.004 * S, 2, 2.2);
        const stripeMesh = makeMesh('helmet_back_stripe', stripeGeo, matSecondary, false);
        stripeMesh.position.set(0, L.headH * 0.46 + pRearStripe[1], pRearStripe[2]);
        trunk.headPivot.add(stripeMesh);
        stripeGeo.dispose();

        mountSurfaceDecal('helmet_front_logo', helmMesh, decalCapMat, [0.096 * S, 0.096 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto', offsetUV: [0, 0.022 * S]
        });
    } else {
        const helmCfg = { style: 'combat_helm', expand: 1.08, crownExpand: 1.10, faceOpenHalfWDeg: 56, wallThick: 0.020 * S, chinGuard: false };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('catcher_helmet_shell', helmGeo, matHelmet));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'combat_goggle' });
        const visorMesh = markNamedPart(makeMesh('catcher_visor_shield', visorGeo, matVisor, false));
        visorMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();

        for (let b = 0; b < 3; b++) {
            const elev = -24 + b * 14;
            const pL = evalVinylHeadPoint(L.headH, 48, elev, 0.036 * S);
            const pM = evalVinylHeadPoint(L.headH, 0, elev, 0.046 * S);
            const pR = evalVinylHeadPoint(L.headH, -48, elev, 0.036 * S);
            const barGeo = makeTaperedTube([
                [pL[0], L.headH * 0.46 + pL[1], pL[2]],
                [pM[0], L.headH * 0.46 + pM[1], pM[2]],
                [pR[0], L.headH * 0.46 + pR[1], pR[2]]
            ], 0.0085 * S, 12, 8);
            trunk.headPivot.add(makeMesh(`catcher_cage_bar_${b}`, barGeo, matMetal));
            barGeo.dispose();
        }

        const pChin = evalVinylHeadPoint(L.headH, 0, -48, 0.036 * S);
        const throatGeo = makeRoundedBox(0.11 * S, 0.062 * S, 0.022 * S, 0.008 * S, 2, 2.4);
        const throatMesh = makeMesh('catcher_throat_guard', throatGeo, matPrimary);
        throatMesh.position.set(0, L.headH * 0.46 + pChin[1] - 0.024 * S, pChin[2] + 0.008 * S);
        throatMesh.rotation.x = 0.24;
        trunk.headPivot.add(throatMesh);
        throatGeo.dispose();

        mountSurfaceDecal('catcher_front_logo', helmMesh, decalCapMat, [0.092 * S, 0.092 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto', offsetUV: [0, 0.078 * S]
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matPrimary, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.08, yEndFrac: 0.78, clearance: 0.014 * S, flareTop: 0.006 * S, flareBot: 0.012 * S
        });
        arm.upperAttachFrame.add(makeMesh(`jersey_sleeve_${side}`, sleeveGeo, matJersey));
        sleeveGeo.dispose();

        const wristGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.56, yEndFrac: 0.90, clearance: 0.012 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`wristband_${side}`, wristGeo, matSecondary));
        wristGeo.dispose();

        if (side === 'l') {
            const bandLedGeo = makeRoundedBox(0.030 * S, 0.018 * S, 0.014 * S, 0.004 * S, 2, 2.2);
            const bandLed = makeMesh('wristband_led_l', bandLedGeo, matLed, false);
            bandLed.position.set(0.048 * S, -L.lowerArmLen * 0.74, 0.016 * S);
            arm.lowerAttachFrame.add(bandLed);
            bandLedGeo.dispose();
        }

        if (gearTier >= 2 && side === 'l') {
            const elbowPadGeo = makeConformedLimbCuff(arm, {
                segment: 'lower', yStartFrac: 0.02, yEndFrac: 0.44, clearance: 0.016 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
            });
            arm.lowerAttachFrame.add(markNamedPart(makeMesh('elbow_guard_l', elbowPadGeo, matHelmet)));
            elbowPadGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const handMat = side === 'l' ? matLeather : matSkin;
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, handMat, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (gearTier >= 3) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.14 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.13 * S, 0.022 * S, 2.6 / pW, 1.4 / (0.13 * S), { oval: 0.76 }), 0.10);
            const pMesh = makeMesh(`catcher_pauldron_${side}`, pGeo, matPrimary);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matPants, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const sockGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.18, yEndFrac: 0.94, clearance: 0.012 * S, flareTop: 0.005 * S, flareBot: 0.004 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`stirrup_sock_${side}`, sockGeo, matPrimary));
        sockGeo.dispose();

        const stripeGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.22, yEndFrac: 0.34, clearance: 0.016 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`sock_stripe_${side}`, stripeGeo, matSecondary));
        stripeGeo.dispose();

        if (gearTier >= 3) {
            const shinGeo = makeRoundedBox(0.115 * S, 0.21 * S, 0.036 * S, 0.014 * S, 2, 2.5);
            const shinMesh = markNamedPart(makeMesh(`catcher_shin_guard_${side}`, shinGeo, matHelmet));
            shinMesh.position.set(0, -L.lowerLegLen * 0.52, 0.056 * S);
            leg.lowerAttachFrame.add(shinMesh);
            shinGeo.dispose();

            const kneeGeo = makeRoundedBox(0.110 * S, 0.088 * S, 0.042 * S, 0.018 * S, 2, 2.6);
            const kneeMesh = makeMesh(`catcher_knee_cap_${side}`, kneeGeo, matSecondary);
            kneeMesh.position.set(0, -L.lowerLegLen * 0.12, 0.062 * S);
            leg.lowerAttachFrame.add(kneeMesh);
            kneeGeo.dispose();
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matPrimary, sole: matDarkRubber, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: false });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: gearTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.52, 0.08 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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