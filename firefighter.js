// Asset: firefighter | Pack: character_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'firefighter',
    name: 'Firefighter',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'articulated_visor'],
    sceneTags: ['character', 'firefighter', 'rescue', 'emergency', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rescue_red', options: ['rescue_red', 'tan_bunker', 'hazmat_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.92, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'fire_helmet', options: ['fire_helmet', 'visor_down', 'bare_head'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rescue Captain', values: { colorway: 'rescue_red', accentColor: '', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'fire_helmet', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Station Cadet', values: { colorway: 'tan_bunker', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'bare_head', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Breacher', values: { colorway: 'rescue_red', accentColor: '#FF9E2C', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'visor_down', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Smokejumper', values: { colorway: 'hazmat_gold', accentColor: '#00E5FF', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'visor_down', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tan Turnout', values: { colorway: 'tan_bunker', accentColor: '#FF9E2C', buildWidth: 1.0, pauldronsTier: 3, headgearStyle: 'fire_helmet', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['fire_axe_rescue', 'fire_engine_ladder', 'fire_hydrant_prop', 'fire_station_hq'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor,
        mountPivotAtLocal, makeOffsetGroup, inferHumanoidRoleProfile, buildHumanoidRigTrunk,
        createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rescue_red', 'tan_bunker', 'hazmat_gold'], 'rescue_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.92, 1.18, 1.06);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['fire_helmet', 'visor_down', 'bare_head'], 'fire_helmet');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        rescue_red: { coat: '#2B333E', pants: '#252C36', helmet: '#C93B4B', stripe: '#E8E33A', tank: '#E5B526', leather: '#4A3121', rubber: '#262A30', metal: '#D4A24C', skin: '#F4C6A8', hair: '#3B2820', beacon: '#FF9E2C' },
        tan_bunker: { coat: '#B89B6A', pants: '#A18456', helmet: '#E5B526', stripe: '#E6F042', tank: '#C93B4B', leather: '#5A3A22', rubber: '#2B2F36', metal: '#B8C4D0', skin: '#F2C1A0', hair: '#2B303C', beacon: '#FF9E2C' },
        hazmat_gold: { coat: '#D99B26', pants: '#353C47', helmet: '#EEF5FB', stripe: '#D8E2EC', tank: '#C93B4B', leather: '#3A3E48', rubber: '#23272E', metal: '#B8C4D0', skin: '#ECC0A4', hair: '#262A34', beacon: '#00E5FF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.rescue_red;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.048 * S,
        rTank: (pauldronsTier === 3 ? 0.052 : 0.064) * S,
        tankH: 0.34 * S
    });

    const matSkin = makeMat('mat_ff_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_ff_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.52, metalness: 0.0 });
    const matCoat = makeMat('mat_ff_coat', 'cloth_accent', { color: pal.coat, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matPants = makeMat('mat_ff_pants', 'cloth_accent', { color: pal.pants, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matStripe = makeMat('mat_ff_stripe', 'secondary_trim', { color: pal.stripe, roughness: 0.36, metalness: 0.12, dayEmissive: pal.stripe, dayEmissiveIntensity: 0.05, nightEmissive: pal.stripe, nightEmissiveIntensity: 0.22 });
    const matHelmet = makeMat('mat_ff_helmet', 'primary_surface', { color: pal.helmet, roughness: 0.28, metalness: 0.08, hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.18 });
    const matTank = makeMat('mat_ff_tank', 'primary_surface', { color: pal.tank, roughness: 0.30, metalness: 0.28, hdrClearcoat: 0.45 });
    const matLeather = makeMat('mat_ff_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matRubber = makeMat('mat_ff_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.76, metalness: 0.04, microKind: 'rubber' });
    const matSole = makeMat('mat_ff_sole', 'stone_mineral', { color: '#1F2329', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matMetal = makeMat('mat_ff_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_ff_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGlass = makeMat('mat_ff_visor', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide });
    const matHeadlamp = makeMat('mat_ff_headlamp', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.08,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.65 : 0.18,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.18, nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.65
    });
    const matBeacon = makeMat('mat_ff_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.10,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.22, nightEmissive: beaconHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matShieldDecal = makeCanvasDecal('mat_ff_shield_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#232832';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E5B526';
        ctx.lineWidth = w * 0.06;
        ctx.stroke();
        ctx.fillStyle = '#C93B4B';
        for (let i = 0; i < 4; i++) {
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(i * Math.PI * 0.5);
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(-r * 0.34, -r * 0.72);
            ctx.lineTo(0, -r * 0.58);
            ctx.lineTo(r * 0.34, -r * 0.72);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.36, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1E232C';
        ctx.font = `bold ${Math.round(w * 0.28)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('01', cx, cy + 2, w * 0.5);
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.12 });

    const matGaugeDecal = makeCanvasDecal('mat_ff_gauge_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#181E26';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3FB950';
        ctx.lineWidth = w * 0.08;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.74, Math.PI * 0.8, Math.PI * 1.85);
        ctx.stroke();
        ctx.strokeStyle = '#E04038';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.74, Math.PI * 1.85, Math.PI * 2.2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.55, cy - r * 0.35);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.22, metalness: 0.08, dayEmissive: '#3FB950', dayEmissiveIntensity: 0.06, nightEmissive: '#3FB950', nightEmissiveIntensity: 0.65 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rescue_red;
        const b = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_ff_coat) matByName.mat_ff_coat.color.set(p.coat);
        if (matByName.mat_ff_pants) matByName.mat_ff_pants.color.set(p.pants);
        if (matByName.mat_ff_helmet) matByName.mat_ff_helmet.color.set(p.helmet);
        if (matByName.mat_ff_tank) matByName.mat_ff_tank.color.set(p.tank);
        if (matByName.mat_ff_leather) matByName.mat_ff_leather.color.set(p.leather);
        if (matByName.mat_ff_metal) matByName.mat_ff_metal.color.set(p.metal);
        if (matByName.mat_ff_stripe) {
            matByName.mat_ff_stripe.color.set(p.stripe);
            setDayEmissive(matByName.mat_ff_stripe, p.stripe, 0.05);
            setNightEmissive(matByName.mat_ff_stripe, p.stripe, 0.22);
        }
        if (matByName.mat_ff_beacon) {
            matByName.mat_ff_beacon.color.set(b);
            setDayEmissive(matByName.mat_ff_beacon, b, 0.22);
            setNightEmissive(matByName.mat_ff_beacon, b, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.070 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matPants);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matPants));
    trunk.torsoPivot.add(torsoMesh);

    const coatGeo = makeConformedGarmentShell(torsoSpec, 0.0 * S, L.torsoH * 0.94, { clearance: 0.015 * S, thickness: 0.018 * S, hemFlare: 0.026 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('turnout_coat', coatGeo, matCoat)));
    coatGeo.dispose();

    const stripeLowGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, 0.088 * S, { isTrimBand: true, thickness: 0.008 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('coat_stripe_lower', stripeLowGeo, matStripe)));
    stripeLowGeo.dispose();

    const stripeMidGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.54, L.torsoH * 0.66, { isTrimBand: true, thickness: 0.008 * S });
    const stripeMid = markNamedPart(makeMesh('coat_stripe_chest', stripeMidGeo, matStripe));
    stripeMid.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(stripeMid);
    stripeMidGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.105 * S, 0.175 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('utility_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.14 * S, 0, 0.002 * S);
    const buckleGeo = makeRoundedBox(0.062 * S, 0.052 * S, 0.024 * S, 0.008 * S, 2, 2.6);
    const buckleMesh = makeMesh('belt_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const flapPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.55, 0, -0.004 * S);
    const flapGeo = makeRoundedBox(0.048 * S, L.torsoH * 0.66, 0.022 * S, 0.008 * S, 2, 2.4);
    const stormFlap = makeMesh('coat_storm_flap', flapGeo, matCoat);
    stormFlap.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.55), flapPos[2]);
    trunk.upperTorsoHost.add(stormFlap);
    flapGeo.dispose();

    for (const [ci, cyFrac] of [0.34, 0.56, 0.78].entries()) {
        const cPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * cyFrac, 0, 0.008 * S);
        const claspGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.018 * S, 0.005 * S, 2, 2.5);
        const clasp = makeMesh(`coat_clasp_${ci + 1}`, claspGeo, matMetal);
        clasp.position.set(0, trunk.toUpperTorsoY(L.torsoH * cyFrac), cPos[2]);
        trunk.upperTorsoHost.add(clasp);
        claspGeo.dispose();
    }

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.125 * S, -Math.PI * 0.44, 0.016 * S);
    const pouchGeo = makeRoundedBox(0.058 * S, 0.088 * S, 0.072 * S, 0.012 * S, 2, 2.4);
    const pouchMesh = markNamedPart(makeMesh('hip_pouch_r', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.y = -0.18;
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const radioPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.74, 0.48, 0.012 * S);
    const radioGeo = makeRoundedBox(0.048 * S, 0.082 * S, 0.032 * S, 0.008 * S, 2, 2.5);
    const radioMesh = markNamedPart(makeMesh('chest_radio_l', radioGeo, matRubber));
    radioMesh.position.set(radioPos[0], trunk.toUpperTorsoY(radioPos[1]), radioPos[2]);
    radioMesh.rotation.y = 0.42;
    trunk.upperTorsoHost.add(radioMesh);
    radioGeo.dispose();

    const antGeo = makeTaperedTube([[0, 0.035 * S, 0], [0.006 * S, 0.09 * S, -0.004 * S], [0.01 * S, 0.145 * S, -0.008 * S]], [0.005 * S, 0.004 * S, 0.0025 * S], 6, 6);
    radioMesh.add(makeMesh('radio_antenna', antGeo, matRubber, false));
    antGeo.dispose();

    const ledGeo = makeRoundedBox(0.014 * S, 0.014 * S, 0.012 * S, 0.004 * S, 2, 2.2);
    const ledMesh = makeMesh('radio_led', ledGeo, matBeacon, false);
    ledMesh.position.set(-0.010 * S, 0.026 * S, 0.014 * S);
    radioMesh.add(ledMesh);
    ledGeo.dispose();

    const torchPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, -0.48, 0.012 * S);
    const torchGeo = makeRoundedBox(0.042 * S, 0.072 * S, 0.034 * S, 0.008 * S, 2, 2.4);
    const torchMesh = markNamedPart(makeMesh('chest_torch_r', torchGeo, matHelmet));
    torchMesh.position.set(torchPos[0], trunk.toUpperTorsoY(torchPos[1]), torchPos[2]);
    torchMesh.rotation.y = -0.42;
    trunk.upperTorsoHost.add(torchMesh);
    torchGeo.dispose();

    const torchLensGeo = new THREE.CylinderGeometry(0.014 * S, 0.015 * S, 0.014 * S, 10);
    torchLensGeo.rotateX(Math.PI * 0.5);
    const torchLens = makeMesh('chest_torch_lens', torchLensGeo, matHeadlamp, false);
    torchLens.position.set(0, 0.016 * S, 0.016 * S);
    torchMesh.add(torchLens);
    torchLensGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0.068 * S, -0.018 * S],
        [0.088 * S, -0.014 * S],
        [0.094 * S, 0.024 * S],
        [0.084 * S, 0.046 * S],
        [0.070 * S, 0.042 * S],
        [0.066 * S, 0.0]
    ], 18);
    const collarMesh = markNamedPart(makeMesh('turnout_collar', collarGeo, matCoat));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const neckGeo = new THREE.CylinderGeometry(0.058 * S, 0.064 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.016 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: '#2E4A68', pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
        const blushGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.010 * S, 0.006 * S, 2, 2.2);
        const blush = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'broad_veteran', mouthStyle: 'stoic_line'
    });

    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, {
        underHelmet: headgearStyle !== 'bare_head', hasAhoge: headgearStyle === 'bare_head'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle !== 'bare_head') {
        const helmCfg = {
            style: 'hard_hat', expand: 1.07, crownExpand: 1.11, sideExpand: 1.07, backExpand: 1.13,
            wallThick: 0.016 * S, brimWidth: 0.044 * S, crownRidge: 0.024 * S, napeFlare: 0.042 * S,
            faceOpenHalfWDeg: 60, faceTopElevDeg: 22, faceBotElevDeg: -38
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.10);
        const helmMesh = markNamedPart(makeMesh('fire_helmet_shell', helmGeo, matHelmet));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const shieldPts = [
            [-0.042 * S, -0.036 * S], [0.042 * S, -0.036 * S],
            [0.050 * S, 0.022 * S], [0.024 * S, 0.056 * S],
            [0, 0.068 * S], [-0.024 * S, 0.056 * S], [-0.050 * S, 0.022 * S]
        ];
        const shieldGeo = makeBeveledExtrude(shieldPts, 0.018 * S, 0.004 * S, { cornerRadius: 0.006 * S, bevelSegments: 2 });
        const shieldPos = evalVinylHeadPoint(L.headH, 0, 42, 0.032 * S);
        const shieldMesh = markNamedPart(makeMesh('helmet_front_shield', shieldGeo, matLeather));
        shieldMesh.position.set(shieldPos[0], L.headH * 0.46 + shieldPos[1], shieldPos[2]);
        shieldMesh.rotation.x = -0.34;
        trunk.headPivot.add(shieldMesh);
        shieldGeo.dispose();
        mountSurfaceDecal('helmet_badge_decal', shieldMesh, matShieldDecal, [0.072 * S, 0.072 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, 0.006 * S]
        });

        for (const sgn of [-1, 1]) {
            const triPos = evalVinylHeadPoint(L.headH, sgn * 84, 52, 0.022 * S);
            const triGeo = makeRoundedBox(0.012 * S, 0.036 * S, 0.068 * S, 0.004 * S, 2, 2.3);
            const triMesh = makeMesh(`helmet_reflector_${sgn > 0 ? 'l' : 'r'}`, triGeo, matStripe, false);
            triMesh.position.set(triPos[0], L.headH * 0.46 + triPos[1], triPos[2]);
            triMesh.rotation.z = -sgn * 0.48;
            trunk.headPivot.add(triMesh);
            triGeo.dispose();
        }

        const lampPos = evalVinylHeadPoint(L.headH, 70, 26, 0.030 * S);
        const lampBodyGeo = new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.058 * S, 12);
        lampBodyGeo.rotateX(Math.PI * 0.5);
        const lampBody = markNamedPart(makeMesh('helmet_lamp_l', lampBodyGeo, matRubber));
        lampBody.position.set(lampPos[0], L.headH * 0.46 + lampPos[1], lampPos[2]);
        trunk.headPivot.add(lampBody);
        lampBodyGeo.dispose();

        const lampLensGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.010 * S, 12);
        lampLensGeo.rotateX(Math.PI * 0.5);
        const lampLens = makeMesh('helmet_lamp_lens', lampLensGeo, matHeadlamp, false);
        lampLens.position.set(0, 0, 0.028 * S);
        lampBody.add(lampLens);
        lampLensGeo.dispose();

        const visorPivotOffset = [0, 0.028 * S, 0.018 * S];
        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [visorPivotOffset[0], L.headH * 0.46 + visorPivotOffset[1], visorPivotOffset[2]], {
            role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 10] }
        });
        const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', {
            rot: [headgearStyle === 'visor_down' ? 0 : -0.78, 0, 0]
        });
        const visorGeo = makeHelmetVisor(L.headH, {
            ...helmCfg, visorStyle: 'riot_shield', pivotOrigin: visorPivotOffset, visorBotElevDeg: -24
        });
        visorOffset.add(markNamedPart(makeMesh('helmet_visor_glass', visorGeo, matGlass, false)));
        visorGeo.dispose();

        for (const sgn of [-1, 1]) {
            const capGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.018 * S, 10);
            capGeo.rotateZ(Math.PI * 0.5);
            const cap = makeMesh(`visor_hinge_${sgn > 0 ? 'l' : 'r'}`, capGeo, matMetal);
            cap.position.set(sgn * (L.headRx * 1.09), 0, 0);
            visorPivot.add(cap);
            capGeo.dispose();
        }
    }

    const backZ = -(L.torsoD * 0.5 + 0.042 * S);
    const frameGeo = makeRoundedBox(0.22 * S, 0.30 * S, 0.044 * S, 0.012 * S, 2, 2.4);
    const scbaFrame = markNamedPart(makeMesh('scba_backplate', frameGeo, matRubber));
    scbaFrame.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.54), backZ);
    trunk.upperTorsoHost.add(scbaFrame);
    frameGeo.dispose();

    for (const sgn of [-1, 1]) {
        const strapStart = [sgn * (L.torsoW * 0.28), L.torsoH * 0.88, -L.torsoD * 0.44];
        const strapEnd = [sgn * (L.torsoW * 0.30), 0.16 * S, L.torsoD * 0.42];
        const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
            mode: 'over_shoulder', clearance: 0.036 * S, strapWidth: 0.038 * S, strapThick: 0.012 * S, inBackMountSpace: false
        });
        const strap = makeMesh(`scba_strap_${sgn > 0 ? 'l' : 'r'}`, strapGeo, matRubber);
        strap.position.set(0, trunk.toUpperTorsoY(0), 0);
        trunk.upperTorsoHost.add(strap);
        strapGeo.dispose();
    }

    if (pauldronsTier >= 2) {
        const tankOffsets = pauldronsTier === 3 ? [-0.062 * S, 0.062 * S] : [0];
        const tankProfile = [
            [0, -L.tankH * 0.5],
            [L.rTank * 0.72, -L.tankH * 0.48],
            [L.rTank, -L.tankH * 0.36],
            [L.rTank, L.tankH * 0.34],
            [L.rTank * 0.78, L.tankH * 0.46],
            [L.rTank * 0.34, L.tankH * 0.5],
            [0, L.tankH * 0.5]
        ];
        for (const [ti, tx] of tankOffsets.entries()) {
            const tankGeo = makeLatheProfile(tankProfile, 16);
            const tankMesh = markNamedPart(makeMesh(`scba_tank_${ti + 1}`, tankGeo, matTank));
            tankMesh.position.set(tx, trunk.toUpperTorsoY(L.torsoH * 0.56), backZ - L.rTank - 0.010 * S);
            trunk.upperTorsoHost.add(tankMesh);
            tankGeo.dispose();

            const bandGeo = new THREE.CylinderGeometry(L.rTank + 0.006 * S, L.rTank + 0.006 * S, 0.028 * S, 16);
            const band = makeMesh(`scba_tank_band_${ti + 1}`, bandGeo, matStripe, false);
            band.position.set(0, 0.04 * S, 0);
            tankMesh.add(band);
            bandGeo.dispose();

            const valveGeo = new THREE.CylinderGeometry(0.018 * S, 0.022 * S, 0.044 * S, 10);
            const valve = makeMesh(`scba_valve_${ti + 1}`, valveGeo, matMetal);
            valve.position.set(0, -L.tankH * 0.5 - 0.016 * S, 0);
            tankMesh.add(valve);
            valveGeo.dispose();
        }

        const rGauge = 0.032 * S;
        const gaugeGeo = new THREE.CylinderGeometry(rGauge, rGauge, 0.018 * S, 16);
        gaugeGeo.rotateX(Math.PI * 0.5);
        const gaugeMesh = markNamedPart(makeMesh('scba_pressure_gauge', gaugeGeo, matMetal));
        gaugeMesh.position.set(0.088 * S, trunk.toUpperTorsoY(L.torsoH * 0.30), backZ - 0.026 * S);
        trunk.upperTorsoHost.add(gaugeMesh);
        gaugeGeo.dispose();
        mountSurfaceDecal('scba_gauge_dial', gaugeMesh, matGaugeDecal, [rGauge * 1.72, rGauge * 1.72], {
            face: '-z', shape: 'circle', surfaceOffset: 0.0045
        });

        const hosePts = [
            [-0.04 * S, trunk.toUpperTorsoY(L.torsoH * 0.80), backZ - L.rTank * 0.8],
            [-0.12 * S, trunk.toUpperTorsoY(L.torsoH * 0.94), -0.06 * S],
            [-0.13 * S, trunk.toUpperTorsoY(L.torsoH * 0.86), 0.08 * S],
            [-0.09 * S, trunk.toUpperTorsoY(L.torsoH * 0.68), L.torsoD * 0.5 + 0.036 * S]
        ];
        const hoseGeo = makeTaperedTube(hosePts, [0.014 * S, 0.013 * S, 0.013 * S, 0.012 * S], 14, 8);
        trunk.upperTorsoHost.add(markNamedPart(makeMesh('scba_air_hose', hoseGeo, matRubber)));
        hoseGeo.dispose();
    } else {
        const packGeo = makeRoundedBox(0.18 * S, 0.20 * S, 0.075 * S, 0.018 * S, 2, 2.4);
        const pack = markNamedPart(makeMesh('station_kit_pack', packGeo, matLeather));
        pack.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.52), backZ - 0.035 * S);
        trunk.upperTorsoHost.add(pack);
        packGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCoat, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffStripeGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.36, yEndFrac: 0.62, clearance: 0.013 * S, flareTop: 0.005 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_stripe_${side}`, cuffStripeGeo, matStripe));
        cuffStripeGeo.dispose();

        const gloveCuffGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.66, yEndFrac: 0.98, clearance: 0.016 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`glove_cuff_${side}`, gloveCuffGeo, matLeather)));
        gloveCuffGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matRubber, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.118 * S * (0.88 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.125 * S, 0.020 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.125 * S), { oval: 0.74 }), 0.10);
            const pMesh = markNamedPart(makeMesh(`shoulder_guard_${side}`, pGeo, matLeather));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const studGeo = new THREE.CylinderGeometry(0.012 * S, 0.014 * S, 0.014 * S, 8);
            const stud = makeMesh(`shoulder_stud_${side}`, studGeo, matMetal, false);
            stud.position.set(sgn * (pW * 0.34), 0.038 * S, 0);
            pPivot.add(stud);
            studGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matPants, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = makeRoundedBox(0.068 * S, 0.072 * S, 0.026 * S, 0.012 * S, 2, 2.4);
        const kneePad = makeMesh(`knee_pad_${side}`, kneeGeo, matRubber);
        kneePad.position.set(0, -0.02 * S, 0.054 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        const legStripeGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.24, yEndFrac: 0.52, clearance: 0.014 * S, flareTop: 0.005 * S, flareBot: 0.006 * S });
        leg.lowerAttachFrame.add(makeMesh(`leg_stripe_${side}`, legStripeGeo, matStripe));
        legStripeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matRubber, sole: matSole, hardware: matStripe
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.52, 0.12 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['tool', 'pickup']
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