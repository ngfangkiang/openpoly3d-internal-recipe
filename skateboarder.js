// Asset: skateboarder | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi street skateboarder with hybrid-skinned limbs, swap headgear, neck headphones & strapped back deck.
// Rig: biped_humanoid (lite_11 / standard_15) | Sockets: hand_r, hand_l, head_top, back_mount, belt_pouch_l

export const meta = {
    id: 'skateboarder',
    name: 'Street Skateboarder',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'skateboarder', 'urban', 'streetwear', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'street_teal', options: ['street_teal', 'sunset_crimson', 'neon_midnight'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        headgearStyle: { type: 'select', group: 'structure', default: 'backward_cap', options: ['backward_cap', 'skate_helmet', 'beanie'] },
        hasBackDeck: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Street Teal', values: { colorway: 'street_teal', accentColor: '', buildWidth: 1.0, headgearStyle: 'backward_cap', hasBackDeck: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lean Cruiser', values: { colorway: 'street_teal', accentColor: '', buildWidth: 0.88, headgearStyle: 'beanie', hasBackDeck: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Vert Pro', values: { colorway: 'sunset_crimson', accentColor: '', buildWidth: 1.18, headgearStyle: 'skate_helmet', hasBackDeck: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Midnight Session', values: { colorway: 'neon_midnight', accentColor: '#00E5FF', buildWidth: 1.06, headgearStyle: 'backward_cap', hasBackDeck: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Park Rider', values: { colorway: 'sunset_crimson', accentColor: '#FF9E2C', buildWidth: 0.94, headgearStyle: 'skate_helmet', hasBackDeck: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['street_skateboard', 'graffiti_spray_can', 'skatepark_quarter_pipe', 'urban_boombox'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeCurvedPatch, makeTaperedTube, makeVinylHead, makeHelmetShell,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['street_teal', 'sunset_crimson', 'neon_midnight'], 'street_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const headgearStyle = pick(options.headgearStyle, ['backward_cap', 'skate_helmet', 'beanie'], 'backward_cap');
    const hasBackDeck = options.hasBackDeck !== undefined ? Boolean(options.hasBackDeck) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, headgearStyle, hasBackDeck, nightMode, scale: S });

    const PALETTES = {
        street_teal: {
            hoodie: '#2EA89C', pants: '#323844', accent: '#FF6B4A', leather: '#5A3A22',
            grip: '#2B3038', metal: '#B8C4D0', wood: '#D4A36A', skin: '#F4C6A8',
            hair: '#3B2820', glow: '#00E5FF', blush: '#FF8A80'
        },
        sunset_crimson: {
            hoodie: '#C93B4B', pants: '#2E4366', accent: '#F2B830', leather: '#4D3322',
            grip: '#262A32', metal: '#D4A24C', wood: '#C48B4C', skin: '#F2C1A0',
            hair: '#262A34', glow: '#FF9E2C', blush: '#FF8A80'
        },
        neon_midnight: {
            hoodie: '#2A3347', pants: '#1E232E', accent: '#FF3B6B', leather: '#3B2D28',
            grip: '#22262E', metal: '#9AA6B5', wood: '#6E4A30', skin: '#E8BCA0',
            hair: '#232732', glow: '#00E5FF', blush: '#FF7A85'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.street_teal;
    const accentHex = resolveHex(accentColor, pal.accent);
    const glowHex = resolveHex(accentColor, pal.glow);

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
        packW: 0.26 * S * buildWidth,
        packH: 0.34 * S,
        packD: 0.12 * S,
        deckW: 0.21 * S,
        deckL: 0.78 * S,
        deckThick: 0.016 * S,
        rWheel: 0.030 * S,
        wheelW: 0.026 * S
    });

    const matSkin = makeMat('mat_skate_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_skate_blush', 'organic_skin', { color: pal.blush, roughness: 0.48, metalness: 0.01 });
    const matHoodie = makeMat('mat_skate_hoodie', 'cloth_accent', { color: pal.hoodie, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matPants = makeMat('mat_skate_pants', 'secondary_trim', { color: pal.pants, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matAccent = makeMat('mat_skate_accent', 'primary_surface', { color: accentHex, roughness: 0.34, metalness: 0.08 });
    const matLeather = makeMat('mat_skate_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matGrip = makeMat('mat_skate_grip', 'primary_surface', { color: pal.grip, roughness: 0.86, metalness: 0.03, microKind: 'rubber' });
    const matWood = makeMat('mat_skate_wood', 'wood_natural', { color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood' });
    const matHair = makeMat('mat_skate_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matMetal = makeMat('mat_skate_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matGlow = makeMat('mat_skate_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const chestDecalMat = makeCanvasDecal('decal_hoodie_chest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.44, w * 0.30, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = accentHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.26, h * 0.56);
        ctx.lineTo(w * 0.50, h * 0.20);
        ctx.lineTo(w * 0.74, h * 0.56);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#1E232E';
        ctx.fillRect(w * 0.20, h * 0.62, w * 0.60, h * 0.18);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SK8', w * 0.5, h * 0.71, w * 0.54);
    }, { size: 256, roughness: 0.75, metalness: 0.02 });

    const deckDecalMat = makeCanvasDecal('decal_deck_art', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E232E';
        ctx.fillRect(w * 0.08, h * 0.04, w * 0.84, h * 0.92);
        ctx.fillStyle = accentHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.12, h * 0.22);
        ctx.lineTo(w * 0.88, h * 0.36);
        ctx.lineTo(w * 0.88, h * 0.58);
        ctx.lineTo(w * 0.12, h * 0.44);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.48, w * 0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OLLIE', w * 0.50, h * 0.76, w * 0.72);
    }, { width: 256, height: 512, roughness: 0.52, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.street_teal;
        const aHex = rHex(applied.accentColor, p.accent);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_skate_hoodie) matByName.mat_skate_hoodie.color.set(p.hoodie);
        if (matByName.mat_skate_pants) matByName.mat_skate_pants.color.set(p.pants);
        if (matByName.mat_skate_accent) matByName.mat_skate_accent.color.set(aHex);
        if (matByName.mat_skate_leather) matByName.mat_skate_leather.color.set(p.leather);
        if (matByName.mat_skate_metal) matByName.mat_skate_metal.color.set(p.metal);
        if (matByName.mat_skate_wood) matByName.mat_skate_wood.color.set(p.wood);
        if (matByName.mat_skate_glow) {
            matByName.mat_skate_glow.color.set(gHex);
            setDayEmissive(matByName.mat_skate_glow, gHex, 0.20);
            setNightEmissive(matByName.mat_skate_glow, gHex, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth,
        chestRx: L.torsoW * 0.5,
        chestRz: L.torsoD * 0.5
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.070 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.205 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matPants));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matPants));
    trunk.torsoPivot.add(torsoMesh);

    const hoodieGeo = makeConformedGarmentShell(torsoSpec, 0.065 * S, L.torsoH * 0.94, {
        clearance: 0.015 * S,
        thickness: 0.018 * S,
        hemFlare: 0.022 * S
    });
    const hoodieMesh = markNamedPart(makeMesh('char_hoodie', hoodieGeo, matHoodie));
    trunk.torsoPivot.add(hoodieMesh);
    hoodieGeo.dispose();

    mountSurfaceDecal('hoodie_chest_graphic', hoodieMesh, chestDecalMat, [0.16 * S, 0.16 * S], {
        face: '+z',
        surfaceOffset: 0.0045,
        offsetUV: [0, 0.04 * S],
        conformToSurface: 'auto'
    });

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, 0.062 * S, {
        overOuterGarment: true,
        thickness: 0.014 * S
    });
    trunk.torsoPivot.add(makeMesh('char_belt', beltGeo, matGrip));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.038 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.056 * S, 0.044 * S, 0.022 * S, 0.007 * S, 2, 2.5);
    const buckleMesh = makeMesh('char_belt_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const pocketPos = torsoSpec.evalOuterSurfaceAt(0.145 * S, 0, -0.006 * S);
    const pocketGeo = makeCurvedPatch(0.19 * S * buildWidth, 0.11 * S, 0.024 * S, 3.2, 0.8, { oval: 0.25 });
    const pocketMesh = makeMesh('hoodie_kangaroo_pocket', pocketGeo, matHoodie);
    pocketMesh.position.set(pocketPos[0], pocketPos[1], pocketPos[2] + 0.010 * S);
    trunk.torsoPivot.add(pocketMesh);
    pocketGeo.dispose();

    const hipPouchPos = torsoSpec.evalOuterSurfaceAt(0.035 * S, Math.PI * 0.42, 0.016 * S);
    const hipPouchGeo = makeRoundedBox(0.068 * S, 0.095 * S, 0.095 * S, 0.018 * S, 2, 2.4);
    const hipPouch = markNamedPart(makeMesh('hip_pouch_l', hipPouchGeo, matAccent));
    hipPouch.position.set(hipPouchPos[0], hipPouchPos[1] - 0.015 * S, hipPouchPos[2]);
    hipPouch.rotation.set(0, 0.12, -0.08);
    trunk.hipsPivot.add(hipPouch);
    hipPouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.018 * S, 0.026 * S, 0.034 * S, 0.004 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp', pouchClaspGeo, matMetal);
    pouchClasp.position.set(hipPouchPos[0] + 0.030 * S, hipPouchPos[1] - 0.005 * S, hipPouchPos[2]);
    trunk.hipsPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const chainPts = [
        [-pelvisW * 0.44, 0.03 * S, 0.065 * S],
        [-pelvisW * 0.53, -0.055 * S, 0.025 * S],
        [-pelvisW * 0.51, -0.070 * S, -0.035 * S],
        [-pelvisW * 0.43, 0.015 * S, -0.075 * S]
    ];
    const chainGeo = makeTaperedTube(chainPts, 0.0075 * S, 12, 6, { profile: 'round' });
    trunk.hipsPivot.add(makeMesh('wallet_chain_r', chainGeo, matMetal));
    chainGeo.dispose();

    const upperY = (y) => trunk.toUpperTorsoY(y);

    const hoodCollarPts = [];
    for (let i = 0; i <= 12; i++) {
        const ang = -Math.PI * 0.68 + (i / 12) * Math.PI * 1.36;
        const rC = 0.105 * S;
        hoodCollarPts.push([Math.sin(ang) * rC, upperY(L.torsoH - 0.008 * S - Math.cos(ang) * 0.016 * S), -Math.cos(ang) * rC - 0.015 * S]);
    }
    const hoodCollarGeo = makeTaperedTube(hoodCollarPts, 0.034 * S, 14, 8, { profile: 'round' });
    trunk.upperTorsoHost.add(makeMesh('hoodie_hood_collar', hoodCollarGeo, matHoodie));
    hoodCollarGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const dsTop = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, sgn * 0.34, 0.010 * S);
        const dsBot = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.56, sgn * 0.38, 0.014 * S);
        const dsGeo = makeTaperedTube([
            [dsTop[0], upperY(dsTop[1]), dsTop[2]],
            [(dsTop[0] + dsBot[0]) * 0.5, upperY((dsTop[1] + dsBot[1]) * 0.5), Math.max(dsTop[2], dsBot[2]) + 0.008 * S],
            [dsBot[0], upperY(dsBot[1]), dsBot[2]]
        ], 0.0065 * S, 8, 6, { profile: 'round' });
        trunk.upperTorsoHost.add(makeMesh(`hoodie_drawstring_${tag}`, dsGeo, matAccent));
        dsGeo.dispose();

        const agletGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.022 * S, 8);
        const aglet = makeMesh(`hoodie_aglet_${tag}`, agletGeo, matMetal);
        aglet.position.set(dsBot[0], upperY(dsBot[1] - 0.008 * S), dsBot[2]);
        trunk.upperTorsoHost.add(aglet);
        agletGeo.dispose();
    }

    const hpBandPts = [];
    for (let i = 0; i <= 10; i++) {
        const ang = -Math.PI * 0.55 + (i / 10) * Math.PI * 1.10;
        const rBand = 0.098 * S;
        hpBandPts.push([Math.sin(ang) * rBand, upperY(L.torsoH + 0.012 * S), -Math.cos(ang) * rBand - 0.005 * S]);
    }
    const hpBandGeo = makeTaperedTube(hpBandPts, 0.014 * S, 12, 8, { profile: 'strap', aspect: 1.5 });
    trunk.upperTorsoHost.add(markNamedPart(makeMesh('neck_headphones_band', hpBandGeo, matGrip)));
    hpBandGeo.dispose();

    const rCup = 0.044 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cupGeo = makeLatheProfile([
            [0, -0.022 * S], [rCup * 0.85, -0.022 * S], [rCup, -0.008 * S],
            [rCup * 0.96, 0.016 * S], [rCup * 0.65, 0.026 * S], [0, 0.026 * S]
        ], 14);
        const cup = makeMesh(`headphone_cup_${tag}`, cupGeo, matAccent);
        cup.rotation.set(0.32, sgn * 0.55, -sgn * Math.PI * 0.5);
        cup.position.set(sgn * 0.096 * S, upperY(L.torsoH + 0.002 * S), 0.055 * S);
        trunk.upperTorsoHost.add(cup);
        cupGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(rCup * 0.62, 0.0055 * S, 8, 16);
        const ring = makeMesh(`headphone_led_${tag}`, ringGeo, matGlow, false);
        ring.rotation.set(0.32, sgn * 0.55 + Math.PI * 0.5, 0);
        ring.position.set(sgn * 0.114 * S, upperY(L.torsoH - 0.002 * S), 0.068 * S);
        trunk.upperTorsoHost.add(ring);
        ringGeo.dispose();
    }

    const neckGeo = new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, upperY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye,
            irisColor: accentHex,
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
            normalOffset: -rEye * 0.22
        });

        const blushGeo = makeRoundedBox(0.044 * S, 0.018 * S, 0.010 * S, 0.006 * S, 2, 2.4);
        const blushMesh = makeMesh(`cheek_blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot,
            azimuthDeg: sgn * 30,
            elevationDeg: -14,
            normalOffset: -0.002 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle === 'none' ? 'upturned_cute' : roleProfile.noseStyle,
        mouthStyle: roleProfile.mouthStyle === 'none' ? 'sculpted_cavity' : roleProfile.mouthStyle
    });

    const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, {
        underHelmet: headgearStyle !== 'backward_cap',
        hasAhoge: headgearStyle === 'backward_cap'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'backward_cap') {
        const capDomeGeo = makeHelmetShell(L.headH, {
            style: 'dome_helm',
            crownExpand: 1.11,
            sideExpand: 1.09,
            backExpand: 1.10,
            wallThick: 0.015 * S,
            bottomCutRatio: 0.22
        });
        const capDome = markNamedPart(makeMesh('skate_cap_dome', capDomeGeo, matAccent));
        capDome.position.set(0, L.headH * 0.46, 0);
        capDome.rotation.set(-0.10, 0.06, -0.05);
        trunk.headPivot.add(capDome);
        capDomeGeo.dispose();

        const brimPts = [
            [-0.105 * S, 0],
            [-0.112 * S, -0.095 * S],
            [-0.085 * S, -0.155 * S],
            [0, -0.172 * S],
            [0.085 * S, -0.155 * S],
            [0.112 * S, -0.095 * S],
            [0.105 * S, 0]
        ];
        const brimGeo = makeBeveledExtrude(brimPts, 0.015 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.025 * S });
        const brimMesh = makeMesh('skate_cap_brim', brimGeo, matGrip);
        brimMesh.position.set(0, L.headH * 0.58, -L.headRz * 0.92);
        brimMesh.rotation.set(0.14, 0.06, -0.05);
        trunk.headPivot.add(brimMesh);
        brimGeo.dispose();

        const capBtnGeo = makeRoundedBox(0.028 * S, 0.018 * S, 0.028 * S, 0.008 * S, 2, 2.5);
        const capBtn = makeMesh('skate_cap_button', capBtnGeo, matMetal);
        capBtn.position.set(0.012 * S, L.headH * 0.97, -0.022 * S);
        trunk.headPivot.add(capBtn);
        capBtnGeo.dispose();
    } else if (headgearStyle === 'skate_helmet') {
        const helmGeo = makeHelmetShell(L.headH, {
            style: 'open_face',
            faceOpenHalfWDeg: 62,
            faceTopElevDeg: 26,
            faceBotElevDeg: -10,
            crownExpand: 1.13,
            sideExpand: 1.11,
            backExpand: 1.13,
            wallThick: 0.022 * S
        });
        const helmMesh = markNamedPart(makeMesh('skate_helmet_shell', helmGeo, matAccent));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        for (const sgn of [-1, 1]) {
            const studGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.012 * S, 8);
            const stud = makeMesh(`helmet_rivet_${sgn > 0 ? 'l' : 'r'}`, studGeo, matMetal);
            stud.rotation.z = Math.PI * 0.5;
            stud.position.set(sgn * (L.headRx * 1.13), L.headH * 0.48, 0.03 * S);
            trunk.headPivot.add(stud);
            studGeo.dispose();
        }

        const ventGeo = makeRoundedBox(0.055 * S, 0.018 * S, 0.14 * S, 0.006 * S, 2, 2.4);
        const vent = makeMesh('helmet_top_stripe', ventGeo, matGrip);
        vent.position.set(0, L.headH * 0.96, -0.01 * S);
        trunk.headPivot.add(vent);
        ventGeo.dispose();
    } else {
        const beanieGeo = makeHelmetShell(L.headH, {
            style: 'dome_helm',
            crownExpand: 1.12,
            sideExpand: 1.10,
            backExpand: 1.12,
            wallThick: 0.020 * S,
            bottomCutRatio: 0.18
        });
        const beanie = markNamedPart(makeMesh('skate_beanie_crown', beanieGeo, matAccent));
        beanie.position.set(0, L.headH * 0.48, 0);
        trunk.headPivot.add(beanie);
        beanieGeo.dispose();

        const cuffGeo = new THREE.TorusGeometry(L.headRx * 1.08, 0.024 * S, 10, 20);
        const cuff = makeMesh('skate_beanie_cuff', cuffGeo, matHoodie);
        cuff.rotation.x = Math.PI * 0.5 - 0.12;
        cuff.position.set(0, L.headH * 0.62, -0.006 * S);
        trunk.headPivot.add(cuff);
        cuffGeo.dispose();

        const patchGeo = makeRoundedBox(0.052 * S, 0.030 * S, 0.014 * S, 0.005 * S, 2, 2.4);
        const patch = makeMesh('skate_beanie_patch', patchGeo, matMetal);
        patch.position.set(0.055 * S, L.headH * 0.64, L.headRz * 1.10);
        patch.rotation.y = 0.25;
        trunk.headPivot.add(patch);
        patchGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matHoodie, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: 0.060 * S,
            rJoint: 0.050 * S,
            rEnd: 0.043 * S,
            origin: [sgn * L.shoulderHalfW, upperY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22,
            lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`,
            lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const elbowPadGeo = makeCurvedPatch(0.085 * S, 0.095 * S, 0.018 * S, 6.0, 2.2, { oval: 0.72 });
        const elbowPad = makeMesh(`elbow_pad_${side}`, elbowPadGeo, matGrip);
        elbowPad.position.set(0, -L.upperArmLen * 0.88, -0.048 * S);
        elbowPad.rotation.y = Math.PI;
        arm.upperAttachFrame.add(elbowPad);
        elbowPadGeo.dispose();

        const sleeveCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower',
            yStartFrac: 0.04,
            yEndFrac: 0.40,
            clearance: 0.014 * S,
            flareTop: 0.010 * S,
            flareBot: 0.008 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, sleeveCuffGeo, matHoodie));
        sleeveCuffGeo.dispose();

        const wristGeo = makeConformedLimbCuff(arm, {
            segment: 'lower',
            yStartFrac: 0.62,
            yEndFrac: 0.92,
            clearance: 0.012 * S,
            flareTop: 0.006 * S,
            flareBot: 0.005 * S
        });
        arm.lowerAttachFrame.add(makeMesh(side === 'r' ? 'wrist_guard_r' : 'sweatband_l', wristGeo, side === 'r' ? matGrip : matAccent));
        wristGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen,
            endRestRot: arm.endRestRot,
            scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matPants, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: 0.070 * S,
            rJoint: 0.058 * S,
            rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0],
            isLeg: true,
            profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`,
            lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const cargoGeo = makeRoundedBox(0.036 * S, 0.115 * S, 0.095 * S, 0.010 * S, 2, 2.3);
        const cargo = makeMesh(`cargo_pocket_${side}`, cargoGeo, matPants);
        cargo.position.set(sgn * 0.062 * S, -L.upperLegLen * 0.56, 0.008 * S);
        leg.upperAttachFrame.add(cargo);
        cargoGeo.dispose();

        const kneePadGeo = makeCurvedPatch(0.105 * S, 0.115 * S, 0.022 * S, 5.5, 2.4, { oval: 0.78 });
        const kneePad = markNamedPart(makeMesh(`knee_pad_${side}`, kneePadGeo, matGrip));
        kneePad.position.set(0, -0.022 * S, 0.064 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneePadGeo.dispose();

        const kneeCapGeo = makeCurvedPatch(0.072 * S, 0.078 * S, 0.014 * S, 5.0, 2.2, { oval: 0.80 });
        const kneeCap = makeMesh(`knee_cap_${side}`, kneeCapGeo, matAccent);
        kneeCap.position.set(0, -0.022 * S, 0.076 * S);
        leg.lowerAttachFrame.add(kneeCap);
        kneeCapGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        const bootRes = buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather,
            sole: matGrip,
            hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: false });

        if (bootRes && bootRes.sole) {
            const ledGeo = makeRoundedBox(0.012 * S, 0.012 * S, 0.088 * S, 0.004 * S, 2, 2.4);
            const led = makeMesh(`sneaker_led_${side}`, ledGeo, matGlow, false);
            led.position.set(
                bootRes.sole.position.x + sgn * 0.060 * S,
                bootRes.sole.position.y + 0.004 * S,
                bootRes.sole.position.z - 0.015 * S
            );
            bootRes.group.add(led);
            ledGeo.dispose();
        }
    }

    const packGroup = makeGroup('back_pack_group');
    packGroup.position.set(0, upperY(L.torsoH * 0.52), -(L.torsoD * 0.5 + L.packD * 0.42));
    trunk.upperTorsoHost.add(packGroup);

    const packBodyGeo = makeRoundedBox(L.packW, L.packH, L.packD, 0.032 * S, 2, 2.4, 0.92);
    packGroup.add(markNamedPart(makeMesh('skate_pack_body', packBodyGeo, matGrip)));
    packBodyGeo.dispose();

    const packPouchGeo = makeRoundedBox(L.packW * 0.82, L.packH * 0.44, 0.048 * S, 0.018 * S, 2, 2.4);
    const packPouch = makeMesh('skate_pack_pouch', packPouchGeo, matAccent);
    packPouch.position.set(0, -L.packH * 0.16, -(L.packD * 0.5 + 0.012 * S));
    packGroup.add(packPouch);
    packPouchGeo.dispose();

    const packPatchGeo = makeRoundedBox(0.068 * S, 0.038 * S, 0.014 * S, 0.005 * S, 2, 2.4);
    const packPatch = makeMesh('skate_pack_badge', packPatchGeo, matMetal);
    packPatch.position.set(0, L.packH * 0.24, -(L.packD * 0.5 + 0.004 * S));
    packGroup.add(packPatch);
    packPatchGeo.dispose();

    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.36, L.torsoH * 0.90, -L.torsoD * 0.38],
        [-L.torsoW * 0.42, 0.08 * S, -L.torsoD * 0.36],
        { mode: 'cross_chest', clearance: 0.022 * S, strapWidth: 0.042 * S, strapThick: 0.010 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(makeMesh('sling_chest_strap', strapGeo, matLeather));
    strapGeo.dispose();

    const strapClipPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.58, 0.28, 0.024 * S);
    const strapClipGeo = makeRoundedBox(0.046 * S, 0.032 * S, 0.020 * S, 0.006 * S, 2, 2.4);
    const strapClip = makeMesh('sling_strap_buckle', strapClipGeo, matMetal);
    strapClip.position.set(strapClipPos[0], strapClipPos[1], strapClipPos[2]);
    strapClip.rotation.set(0, 0.28, 0.58);
    trunk.torsoPivot.add(strapClip);
    strapClipGeo.dispose();

    if (hasBackDeck) {
        const deckGroup = makeGroup('back_skateboard_group');
        deckGroup.position.set(0, 0.02 * S, -(L.packD * 0.5 + 0.034 * S));
        deckGroup.rotation.set(0.06, 0, -0.28);
        packGroup.add(deckGroup);

        const halfW = L.deckW * 0.5;
        const halfL = L.deckL * 0.5;
        const straightL = halfL - halfW * 0.92;
        const deckPts = [
            [-halfW, -straightL],
            [-halfW * 0.88, -halfL * 0.88],
            [-halfW * 0.45, -halfL],
            [halfW * 0.45, -halfL],
            [halfW * 0.88, -halfL * 0.88],
            [halfW, -straightL],
            [halfW, straightL],
            [halfW * 0.88, halfL * 0.88],
            [halfW * 0.45, halfL],
            [-halfW * 0.45, halfL],
            [-halfW * 0.88, halfL * 0.88],
            [-halfW, straightL]
        ];
        const deckGeo = makeBeveledExtrude(deckPts, L.deckThick, 0.004 * S, { axis: 'z', cornerRadius: 0.018 * S });
        const deckMesh = markNamedPart(makeMesh('back_skate_deck', deckGeo, matWood));
        deckGroup.add(deckMesh);
        deckGeo.dispose();

        const gripStripGeo = makeRoundedBox(L.deckW * 0.86, L.deckL * 0.84, 0.008 * S, 0.003 * S, 2, 2.4);
        const gripStrip = makeMesh('back_skate_griptape', gripStripGeo, matGrip);
        gripStrip.position.set(0, 0, L.deckThick * 0.5 + 0.002 * S);
        deckGroup.add(gripStrip);
        gripStripGeo.dispose();

        mountSurfaceDecal('back_deck_graphic', deckMesh, deckDecalMat, [L.deckW * 0.78, L.deckL * 0.44], {
            face: '-z',
            surfaceOffset: 0.0045,
            offsetUV: [0, 0],
            conformToSurface: 'auto'
        });

        for (const strapY of [-0.11 * S, 0.11 * S]) {
            const cinchGeo = makeRoundedBox(L.deckW + 0.028 * S, 0.032 * S, 0.044 * S, 0.007 * S, 2, 2.4);
            const cinch = makeMesh(`deck_cinch_${strapY > 0 ? 'top' : 'bot'}`, cinchGeo, matLeather);
            cinch.position.set(0, strapY, 0.014 * S);
            deckGroup.add(cinch);
            cinchGeo.dispose();
        }

        const wheelGeo = makeLatheProfile([
            [0, -L.wheelW * 0.5],
            [L.rWheel * 0.82, -L.wheelW * 0.5],
            [L.rWheel, -L.wheelW * 0.30],
            [L.rWheel, L.wheelW * 0.30],
            [L.rWheel * 0.82, L.wheelW * 0.5],
            [0, L.wheelW * 0.5]
        ], 14);

        for (const endTag of ['top', 'bot']) {
            const yT = (endTag === 'top' ? 1 : -1) * (L.deckL * 0.29);
            const baseGeo = makeRoundedBox(0.062 * S, 0.072 * S, 0.018 * S, 0.004 * S, 2, 2.4);
            const basePlate = makeMesh(`truck_base_${endTag}`, baseGeo, matMetal);
            basePlate.position.set(0, yT, -(L.deckThick * 0.5 + 0.008 * S));
            deckGroup.add(basePlate);
            baseGeo.dispose();

            const riserGeo = makeRoundedBox(0.036 * S, 0.032 * S, 0.042 * S, 0.006 * S, 2, 2.4);
            const riser = makeMesh(`truck_kingpin_${endTag}`, riserGeo, matMetal);
            riser.position.set(0, yT, -(L.deckThick * 0.5 + 0.030 * S));
            deckGroup.add(riser);
            riserGeo.dispose();

            const axleGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, L.deckW * 0.96, 10);
            const axle = makeMesh(`truck_axle_${endTag}`, axleGeo, matMetal);
            axle.rotation.z = Math.PI * 0.5;
            axle.position.set(0, yT, -(L.deckThick * 0.5 + 0.046 * S));
            deckGroup.add(axle);
            axleGeo.dispose();

            for (const wSgn of [-1, 1]) {
                const wTag = wSgn > 0 ? 'l' : 'r';
                const wheel = makeMesh(`skate_wheel_${endTag}_${wTag}`, wheelGeo, matAccent);
                wheel.rotation.z = -Math.PI * 0.5;
                wheel.position.set(wSgn * (L.deckW * 0.44), yT, -(L.deckThick * 0.5 + 0.046 * S));
                deckGroup.add(wheel);

                const hubGeo = new THREE.CylinderGeometry(L.rWheel * 0.42, L.rWheel * 0.42, L.wheelW + 0.004 * S, 8);
                const hub = makeMesh(`skate_wheel_hub_${endTag}_${wTag}`, hubGeo, matGlow, false);
                hub.rotation.z = Math.PI * 0.5;
                hub.position.set(wSgn * (L.deckW * 0.44), yT, -(L.deckThick * 0.5 + 0.046 * S));
                deckGroup.add(hub);
                hubGeo.dispose();
            }
        }
        wheelGeo.dispose();
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, upperY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: 1, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [hipPouchPos[0] + 0.025 * S, hipPouchPos[1] - 0.015 * S, hipPouchPos[2]], [0, Math.PI * 0.5, 0], {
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