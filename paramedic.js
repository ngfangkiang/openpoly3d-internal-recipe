// Asset: paramedic | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Vinyl Chibi Hero EMS Medic
// Features: Conformed EMS vest, stethoscope, shoulder mic, rescue helmet/visor, dorsal trauma pack

export const meta = {
    id: 'paramedic',
    name: 'Emergency Paramedic',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'paramedic', 'medical', 'emergency_rescue', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ems_navy', options: ['ems_navy', 'hi_vis_rescue', 'air_medevac'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        headgearStyle: { type: 'select', group: 'structure', default: 'rescue_helmet', options: ['rescue_helmet', 'ems_cap', 'bare_head'] },
        hasTraumaPack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'EMS Responder', values: { colorway: 'ems_navy', accentColor: '', buildWidth: 1.0, headgearStyle: 'rescue_helmet', hasTraumaPack: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Clinic Medic', values: { colorway: 'ems_navy', accentColor: '', buildWidth: 0.88, headgearStyle: 'bare_head', hasTraumaPack: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Rescue', values: { colorway: 'hi_vis_rescue', accentColor: '', buildWidth: 1.18, headgearStyle: 'rescue_helmet', hasTraumaPack: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Dispatch', values: { colorway: 'ems_navy', accentColor: '#00E5FF', buildWidth: 1.0, headgearStyle: 'ems_cap', hasTraumaPack: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Air Medevac', values: { colorway: 'air_medevac', accentColor: '#FF9E2C', buildWidth: 0.94, headgearStyle: 'ems_cap', hasTraumaPack: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ambulance_rescue_van', 'portable_defibrillator_kit', 'emergency_trauma_pack', 'hospital_clinic_stretcher'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        bakeConvexEdgeHighlight, makeVinylHead, makeHelmetShell, makeHelmetVisor,
        makeTorsoConformedStrap, makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ems_navy', 'hi_vis_rescue', 'air_medevac'], 'ems_navy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const headgearStyle = pick(options.headgearStyle, ['rescue_helmet', 'ems_cap', 'bare_head'], 'rescue_helmet');
    const hasTraumaPack = options.hasTraumaPack !== undefined ? Boolean(options.hasTraumaPack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, headgearStyle, hasTraumaPack, nightMode, scale: S });

    const PALETTES = {
        ems_navy: {
            uniform: '#273D5C', pants: '#202938', vest: '#D63844', hiVis: '#DCE838',
            helmet: '#EEF4FA', trim: '#2E343E', metal: '#B8C4D0', glove: '#47A8BD',
            skin: '#F4C6A8', hair: '#3B2820', iris: '#2F6FD6', beacon: '#00E5FF', pack: '#C93B4B'
        },
        hi_vis_rescue: {
            uniform: '#2E3642', pants: '#242A33', vest: '#E26A2C', hiVis: '#E5F23A',
            helmet: '#F2C94C', trim: '#2A2F38', metal: '#C2CDD8', glove: '#3FA7A3',
            skin: '#F2C1A0', hair: '#2B303C', iris: '#3B8C5A', beacon: '#FF9E2C', pack: '#D94A2B'
        },
        air_medevac: {
            uniform: '#235AA6', pants: '#1F2A3C', vest: '#F0F5FA', hiVis: '#F2C94C',
            helmet: '#235AA6', trim: '#2A313D', metal: '#C4D0DC', glove: '#52B4D0',
            skin: '#EBC0A3', hair: '#262A34', iris: '#235AA6', beacon: '#00E5FF', pack: '#2F6FD6'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.ems_navy;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const hiVisHex = resolveHex(accentColor, pal.hiVis);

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
        rNeckTop: 0.056 * S,
        rNeckBot: 0.062 * S,
        rEye: 0.065 * 0.42 * S,
        rBlush: 0.028 * S,
        packW: 0.27 * S * Math.min(1.08, buildWidth),
        packH: 0.33 * S,
        packD: 0.135 * S
    });

    const matSkin = makeMat('mat_ems_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_ems_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0, transparent: true, opacity: 0.42 });
    const matHair = makeMat('mat_ems_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matUniform = makeMat('mat_ems_uniform', 'primary_surface', { color: pal.uniform, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matPants = makeMat('mat_ems_pants', 'secondary_trim', { color: pal.pants, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matVest = makeMat('mat_ems_vest', 'cloth_accent', { color: pal.vest, roughness: 0.74, metalness: 0.04, microKind: 'cloth_fold' });
    const matHiVis = makeMat('mat_ems_hivis', 'secondary_trim', {
        color: hiVisHex, roughness: 0.38, metalness: 0.08,
        emissive: hiVisHex, emissiveIntensity: nightMode ? 0.32 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: hiVisHex, nightEmissiveIntensity: 0.32, nightUseAccent: true
    });
    const matLeather = makeMat('mat_ems_leather', 'secondary_trim', { color: pal.trim, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matGlove = makeMat('mat_ems_glove', 'cloth_accent', { color: pal.glove, roughness: 0.48, metalness: 0.02, microKind: 'rubber' });
    const matHelmet = makeMat('mat_ems_helmet', 'primary_surface', { color: pal.helmet, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.45 });
    const matMetal = makeMat('mat_ems_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matPack = makeMat('mat_ems_pack', 'cloth_accent', { color: pal.pack, roughness: 0.72, metalness: 0.03, microKind: 'cloth_fold' });
    const matVisor = makeMat('mat_ems_visor', 'glass_clear', { color: '#BCE6FA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false });
    const matBeacon = makeMat('mat_ems_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.10,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.20,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrossDecal = makeCanvasDecal('mat_ems_cross_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = w * 0.045;
        ctx.strokeStyle = '#273D5C';
        ctx.stroke();
        const armW = w * 0.20;
        const armL = w * 0.56;
        ctx.fillStyle = '#D6333F';
        ctx.fillRect(cx - armW * 0.5, cy - armL * 0.5, armW, armL);
        ctx.fillRect(cx - armL * 0.5, cy - armW * 0.5, armL, armW);
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.04 });

    const matBackBadgeDecal = makeCanvasDecal('mat_ems_back_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E2C42';
        ctx.fillRect(w * 0.06, h * 0.12, w * 0.88, h * 0.76);
        ctx.strokeStyle = '#DCE838';
        ctx.lineWidth = w * 0.04;
        ctx.strokeRect(w * 0.08, h * 0.14, w * 0.84, h * 0.72);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(w * 0.17, h * 0.30, w * 0.16, h * 0.40);
        ctx.fillRect(w * 0.11, h * 0.42, w * 0.28, h * 0.16);
        ctx.fillStyle = '#D6333F';
        ctx.fillRect(w * 0.20, h * 0.34, w * 0.10, h * 0.32);
        ctx.fillRect(w * 0.14, h * 0.45, w * 0.22, h * 0.10);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.round(h * 0.38)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('EMS', w * 0.66, h * 0.52, w * 0.44);
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ems_navy;
        const bHex = rHex(applied.accentColor, p.beacon);
        const hvHex = rHex(applied.accentColor, p.hiVis);
        if (matByName.mat_ems_uniform) matByName.mat_ems_uniform.color.set(p.uniform);
        if (matByName.mat_ems_pants) matByName.mat_ems_pants.color.set(p.pants);
        if (matByName.mat_ems_vest) matByName.mat_ems_vest.color.set(p.vest);
        if (matByName.mat_ems_helmet) matByName.mat_ems_helmet.color.set(p.helmet);
        if (matByName.mat_ems_pack) matByName.mat_ems_pack.color.set(p.pack);
        if (matByName.mat_ems_glove) matByName.mat_ems_glove.color.set(p.glove);
        if (matByName.mat_ems_hivis) {
            matByName.mat_ems_hivis.color.set(hvHex);
            setDayEmissive(matByName.mat_ems_hivis, '#000000', 0.0);
            setNightEmissive(matByName.mat_ems_hivis, hvHex, 0.32);
        }
        if (matByName.mat_ems_beacon) {
            matByName.mat_ems_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_ems_beacon, bHex, 0.20);
            setNightEmissive(matByName.mat_ems_beacon, bHex, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matPants);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('ems_torso_shirt', torsoSpec.makeTorsoGeo(), matUniform));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, L.torsoH * 0.93, {
        clearance: 0.013 * S, thickness: 0.015 * S, openFrontDeg: 22, lapelFlare: 0.010 * S, hemFlare: 0.016 * S
    });
    const vestMesh = markNamedPart(makeMesh('ems_utility_vest', vestGeo, matVest));
    trunk.torsoPivot.add(vestMesh);
    vestGeo.dispose();

    const hiVisBandGeo = makeConformedGarmentShell(torsoSpec, 0.155 * S, 0.205 * S, {
        isTrimBand: true, thickness: 0.010 * S, openFrontDeg: 22
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('vest_hivis_band', hiVisBandGeo, matHiVis)));
    hiVisBandGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.13 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('ems_duty_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.092 * S, 0, 0.002 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.048 * S, 0.022 * S, 0.008 * S, 2, 2.5), 0.10);
    const buckleMesh = makeMesh('ems_belt_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const hipPouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.48, 0.014 * S);
    const hipPouchGeo = makeRoundedBox(0.058 * S, 0.088 * S, 0.084 * S, 0.014 * S, 2, 2.3);
    const hipPouch = markNamedPart(makeMesh('belt_med_pouch_l', hipPouchGeo, matPack));
    hipPouch.position.set(hipPouchPos[0], hipPouchPos[1] - 0.01 * S, hipPouchPos[2]);
    trunk.torsoPivot.add(hipPouch);
    hipPouchGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.064 * S, 0.026 * S, 0.088 * S, 0.008 * S, 2, 2.2);
    const pouchFlap = makeMesh('belt_med_pouch_flap', pouchFlapGeo, matHiVis);
    pouchFlap.position.set(hipPouchPos[0] + 0.004 * S, hipPouchPos[1] + 0.024 * S, hipPouchPos[2]);
    trunk.torsoPivot.add(pouchFlap);
    pouchFlapGeo.dispose();

    const hipRadioPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, -Math.PI * 0.46, 0.012 * S);
    const hipRadioGeo = makeRoundedBox(0.044 * S, 0.095 * S, 0.058 * S, 0.010 * S, 2, 2.3);
    const hipRadio = markNamedPart(makeMesh('belt_radio_r', hipRadioGeo, matLeather));
    hipRadio.position.set(hipRadioPos[0], hipRadioPos[1], hipRadioPos[2]);
    trunk.torsoPivot.add(hipRadio);
    hipRadioGeo.dispose();

    const radioAntGeo = makeLatheProfile([[0, 0], [0.006 * S, 0], [0.004 * S, 0.085 * S], [0, 0.09 * S]], 8);
    const radioAnt = makeMesh('belt_radio_antenna', radioAntGeo, matLeather);
    radioAnt.position.set(hipRadioPos[0], hipRadioPos[1] + 0.04 * S, hipRadioPos[2] - 0.012 * S);
    trunk.torsoPivot.add(radioAnt);
    radioAntGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pPos = torsoSpec.evalOuterSurfaceAt(0.285 * S, sgn * 0.42, 0.004 * S);
        const pktGeo = makeRoundedBox(0.072 * S, 0.078 * S, 0.024 * S, 0.008 * S, 2, 2.3);
        const pkt = makeMesh(`chest_pocket_${side}`, pktGeo, matVest);
        pkt.position.set(pPos[0], trunk.toUpperTorsoY(pPos[1]), pPos[2]);
        pkt.rotation.y = sgn * 0.34;
        trunk.upperTorsoHost.add(pkt);
        pktGeo.dispose();

        const flapGeo = makeRoundedBox(0.076 * S, 0.020 * S, 0.028 * S, 0.006 * S, 2, 2.2);
        const flap = makeMesh(`chest_pocket_flap_${side}`, flapGeo, matHiVis);
        flap.position.set(pPos[0], trunk.toUpperTorsoY(pPos[1] + 0.028 * S), pPos[2] + 0.003 * S);
        flap.rotation.y = sgn * 0.34;
        trunk.upperTorsoHost.add(flap);
        flapGeo.dispose();
    }

    const badgePos = torsoSpec.evalOuterSurfaceAt(0.35 * S, 0.38, 0.005 * S);
    const badgeGeo = makeRoundedBox(0.054 * S, 0.054 * S, 0.014 * S, 0.006 * S, 2, 2.4);
    const badgeMesh = markNamedPart(makeMesh('ems_chest_badge', badgeGeo, matMetal));
    badgeMesh.position.set(badgePos[0], trunk.toUpperTorsoY(badgePos[1]), badgePos[2]);
    badgeMesh.rotation.y = 0.32;
    trunk.upperTorsoHost.add(badgeMesh);
    badgeGeo.dispose();
    mountSurfaceDecal('ems_chest_cross_decal', badgeMesh, matCrossDecal, [0.044 * S, 0.044 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    const micPos = torsoSpec.evalOuterSurfaceAt(0.375 * S, -0.52, 0.010 * S);
    const micGeo = makeRoundedBox(0.042 * S, 0.058 * S, 0.028 * S, 0.009 * S, 2, 2.3);
    const micMesh = markNamedPart(makeMesh('shoulder_radio_mic', micGeo, matLeather));
    micMesh.position.set(micPos[0], trunk.toUpperTorsoY(micPos[1]), micPos[2]);
    micMesh.rotation.set(-0.18, -0.42, 0.12);
    trunk.upperTorsoHost.add(micMesh);
    micGeo.dispose();

    const micLedGeo = makeRoundedBox(0.012 * S, 0.012 * S, 0.012 * S, 0.004 * S, 2, 2.2);
    const micLed = makeMesh('shoulder_mic_led', micLedGeo, matBeacon, false);
    micLed.position.set(micPos[0] - 0.006 * S, trunk.toUpperTorsoY(micPos[1] + 0.018 * S), micPos[2] + 0.014 * S);
    trunk.upperTorsoHost.add(micLed);
    micLedGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(L.rNeckTop, L.rNeckBot, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.058 * S, 0],
        [0.076 * S, 0.004 * S],
        [0.080 * S, 0.026 * S],
        [0.070 * S, 0.044 * S],
        [0.058 * S, 0.042 * S],
        [0.058 * S, 0]
    ], 16);
    const collarMesh = markNamedPart(makeMesh('ems_shirt_collar', collarGeo, matUniform));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.016 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const stethPts = [
        [0.072 * S, trunk.toUpperTorsoY(0.24 * S), L.torsoD * 0.56],
        [0.088 * S, trunk.toUpperTorsoY(0.34 * S), L.torsoD * 0.44],
        [0.084 * S, trunk.toUpperTorsoY(0.425 * S), 0.02 * S],
        [0.068 * S, trunk.toUpperTorsoY(0.435 * S), -0.072 * S],
        [0, trunk.toUpperTorsoY(0.438 * S), -0.088 * S],
        [-0.068 * S, trunk.toUpperTorsoY(0.435 * S), -0.072 * S],
        [-0.084 * S, trunk.toUpperTorsoY(0.425 * S), 0.02 * S],
        [-0.086 * S, trunk.toUpperTorsoY(0.33 * S), L.torsoD * 0.45],
        [-0.064 * S, trunk.toUpperTorsoY(0.23 * S), L.torsoD * 0.56]
    ];
    const stethGeo = makeTaperedTube(stethPts, 0.009 * S, 24, 8, { capEnds: true });
    trunk.upperTorsoHost.add(markNamedPart(makeMesh('ems_stethoscope_tube', stethGeo, matLeather)));
    stethGeo.dispose();

    const chestpieceGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.026 * S, 0.008 * S], [0.022 * S, 0.016 * S], [0, 0.016 * S]
    ], 14);
    const chestpiece = makeMesh('ems_stethoscope_diaphragm', chestpieceGeo, matMetal);
    chestpiece.position.set(-0.064 * S, trunk.toUpperTorsoY(0.22 * S), L.torsoD * 0.575);
    chestpiece.rotation.x = Math.PI * 0.5;
    trunk.upperTorsoHost.add(chestpiece);
    chestpieceGeo.dispose();

    const earTipGeo = makeLatheProfile([[0, 0], [0.011 * S, 0.005 * S], [0.010 * S, 0.016 * S], [0, 0.018 * S]], 10);
    const earTip = makeMesh('ems_stethoscope_eartip', earTipGeo, matMetal);
    earTip.position.set(0.072 * S, trunk.toUpperTorsoY(0.225 * S), L.torsoD * 0.565);
    trunk.upperTorsoHost.add(earTip);
    earTipGeo.dispose();

    const headMesh = markNamedPart(makeMesh('ems_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: L.rEye, irisColor: pal.iris, pupilShape: 'round',
            highlightStyle: 'anime_dual', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22 });

        const blushGeo = makeRoundedBox(L.rBlush * 1.4, L.rBlush * 0.85, 0.008 * S, 0.004 * S, 2, 2.2);
        const blush = makeMesh(`blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: 0.002 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, {
        hasAhoge: headgearStyle === 'bare_head',
        underHelmet: headgearStyle !== 'bare_head'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'rescue_helmet') {
        const helmCfg = {
            style: 'open_face',
            expand: 1.07,
            crownExpand: 1.09,
            sideExpand: 1.07,
            backExpand: 1.08,
            wallThick: 0.018 * S,
            faceOpenHalfWDeg: 62,
            faceTopElevDeg: 28,
            faceBotElevDeg: -38,
            crownRidge: 0.016 * S,
            napeFlare: 0.018 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.10);
        const helmMesh = markNamedPart(makeMesh('ems_rescue_helmet', helmGeo, matHelmet));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const crestGeo = makeRoundedBox(0.044 * S, 0.032 * S, 0.26 * S, 0.012 * S, 2, 2.4);
        const crestMesh = makeMesh('helmet_safety_crest', crestGeo, matHiVis);
        crestMesh.position.set(0, L.headH * 0.99, -0.015 * S);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();

        const lampGeo = makeRoundedBox(0.056 * S, 0.034 * S, 0.042 * S, 0.009 * S, 2, 2.3);
        const lampHousing = makeMesh('helmet_headlamp_housing', lampGeo, matLeather);
        lampHousing.position.set(0, L.headH * 0.87, L.headRz * 1.12);
        trunk.headPivot.add(lampHousing);
        lampGeo.dispose();

        const lensGeo = makeRoundedBox(0.036 * S, 0.020 * S, 0.012 * S, 0.005 * S, 2, 2.2);
        const lampLens = makeMesh('helmet_headlamp_lens', lensGeo, matBeacon, false);
        lampLens.position.set(0, L.headH * 0.87, L.headRz * 1.22);
        trunk.headPivot.add(lampLens);
        lensGeo.dispose();

        const visorPivotOffset = [0, 0.05 * L.headH, 0.02 * L.headH];
        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [
            visorPivotOffset[0], L.headH * 0.46 + visorPivotOffset[1], visorPivotOffset[2]
        ], { role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 10] } });
        const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', { rot: [-0.26, 0, 0] });
        const visorGeo = makeHelmetVisor(L.headH, {
            ...helmCfg, visorStyle: 'riot_shield', pivotOrigin: visorPivotOffset
        });
        visorOffset.add(markNamedPart(makeMesh('ems_helmet_visor', visorGeo, matVisor, false)));
        visorGeo.dispose();

        mountSurfaceDecal('helmet_cross_decal_l', helmMesh, matCrossDecal, [0.078 * S, 0.078 * S], {
            face: '+x', shape: 'circle', surfaceOffset: 0.005, offsetUV: [0, 0.02 * S]
        });
        mountSurfaceDecal('helmet_cross_decal_r', helmMesh, matCrossDecal, [0.078 * S, 0.078 * S], {
            face: '-x', shape: 'circle', surfaceOffset: 0.005, offsetUV: [0, 0.02 * S]
        });
    } else if (headgearStyle === 'ems_cap') {
        const capCfg = {
            style: 'dome_helm',
            expand: 1.05,
            crownExpand: 1.07,
            sideExpand: 1.04,
            backExpand: 1.05,
            wallThick: 0.012 * S,
            bottomCutRatio: 0.16,
            frontCutRatio: 0.22
        };
        const capGeo = makeHelmetShell(L.headH, capCfg);
        const capMesh = markNamedPart(makeMesh('ems_peaked_cap', capGeo, matUniform));
        capMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(capMesh);
        capGeo.dispose();

        const brimGeo = makeCurvedPatch(0.24 * S, 0.13 * S, 0.014 * S, 2.2 / Math.max(0.05, 0.24 * S), 0.6, { oval: 0.82 });
        const brimMesh = makeMesh('ems_cap_brim', brimGeo, matLeather);
        brimMesh.rotation.set(Math.PI * 0.56, 0, 0);
        brimMesh.position.set(0, L.headH * 0.69, L.headRz * 1.18);
        trunk.headPivot.add(brimMesh);
        brimGeo.dispose();

        const capBadgeGeo = makeRoundedBox(0.052 * S, 0.052 * S, 0.014 * S, 0.006 * S, 2, 2.4);
        const capBadge = makeMesh('ems_cap_badge', capBadgeGeo, matMetal);
        capBadge.position.set(0, L.headH * 0.80, L.headRz * 1.04);
        capBadge.rotation.x = -0.26;
        trunk.headPivot.add(capBadge);
        capBadgeGeo.dispose();
        mountSurfaceDecal('ems_cap_cross_decal', capBadge, matCrossDecal, [0.042 * S, 0.042 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matUniform, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const epauletteGeo = makeRoundedBox(0.064 * S, 0.016 * S, 0.044 * S, 0.006 * S, 2, 2.3);
        const epaulette = makeMesh(`shoulder_patch_${side}`, epauletteGeo, matHiVis);
        epaulette.position.set(sgn * 0.018 * S, -0.025 * S, 0);
        epaulette.rotation.z = -sgn * 0.25;
        arm.upperAttachFrame.add(epaulette);
        epauletteGeo.dispose();

        const sleeveBandGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.36, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_hivis_cuff_${side}`, sleeveBandGeo, matHiVis));
        sleeveBandGeo.dispose();

        const gloveCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.72, yEndFrac: 0.98, clearance: 0.010 * S, flareTop: 0.006 * S, flareBot: 0.004 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`glove_wrist_cuff_${side}`, gloveCuffGeo, matGlove));
        gloveCuffGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matGlove, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matPants, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const cargoGeo = makeRoundedBox(0.032 * S, 0.11 * S, 0.082 * S, 0.010 * S, 2, 2.3);
        const cargo = makeMesh(`cargo_pocket_${side}`, cargoGeo, matPants);
        cargo.position.set(sgn * 0.058 * S, -L.upperLegLen * 0.48, 0.004 * S);
        leg.upperAttachFrame.add(cargo);
        cargoGeo.dispose();

        const kneeGeo = makeRoundedBox(0.072 * S, 0.072 * S, 0.028 * S, 0.012 * S, 2, 2.4);
        const kneePad = makeMesh(`knee_pad_${side}`, kneeGeo, matLeather);
        kneePad.position.set(0, -0.025 * S, 0.052 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matPants, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S });
    }

    if (hasTraumaPack) {
        const packZ = -(L.torsoD * 0.5 + L.packD * 0.5 + 0.018 * S);
        const packY = trunk.toUpperTorsoY(L.torsoH * 0.54);
        const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.packW, L.packH, L.packD, 0.032 * S, 2, 2.35), 0.08);
        const packBody = markNamedPart(makeMesh('ems_trauma_pack', packGeo, matPack));
        packBody.position.set(0, packY, packZ);
        trunk.upperTorsoHost.add(packBody);
        packGeo.dispose();

        const packLidGeo = makeRoundedBox(L.packW * 0.94, 0.056 * S, L.packD * 0.96, 0.016 * S, 2, 2.3);
        const packLid = makeMesh('trauma_pack_lid', packLidGeo, matVest);
        packLid.position.set(0, packY + L.packH * 0.44, packZ - 0.004 * S);
        trunk.upperTorsoHost.add(packLid);
        packLidGeo.dispose();

        const handleGeo = makeTaperedTube([
            [-0.048 * S, packY + L.packH * 0.50, packZ],
            [-0.042 * S, packY + L.packH * 0.50 + 0.045 * S, packZ],
            [0.042 * S, packY + L.packH * 0.50 + 0.045 * S, packZ],
            [0.048 * S, packY + L.packH * 0.50, packZ]
        ], 0.010 * S, 12, 8, { capEnds: true });
        trunk.upperTorsoHost.add(makeMesh('trauma_pack_handle', handleGeo, matLeather));
        handleGeo.dispose();

        const packStripGeo = makeRoundedBox(L.packW * 0.88, 0.030 * S, 0.016 * S, 0.005 * S, 2, 2.2);
        const packStrip = makeMesh('trauma_pack_hivis_strip', packStripGeo, matHiVis);
        packStrip.position.set(0, packY - L.packH * 0.28, packZ - L.packD * 0.48);
        trunk.upperTorsoHost.add(packStrip);
        packStripGeo.dispose();

        for (const sgn of [-1, 1]) {
            const sidePouchGeo = makeRoundedBox(0.042 * S, 0.14 * S, 0.088 * S, 0.012 * S, 2, 2.3);
            const sidePouch = makeMesh(`trauma_pack_side_pouch_${sgn > 0 ? 'l' : 'r'}`, sidePouchGeo, matLeather);
            sidePouch.position.set(sgn * (L.packW * 0.5 + 0.012 * S), packY - 0.03 * S, packZ);
            trunk.upperTorsoHost.add(sidePouch);
            sidePouchGeo.dispose();

            const strapGeo = makeTorsoConformedStrap(torsoSpec, [sgn * 0.10 * S, L.torsoH * 0.78, -(L.torsoD * 0.5 + 0.02 * S)], [sgn * 0.12 * S, 0.14 * S, -(L.torsoD * 0.5 + 0.02 * S)], {
                mode: 'over_shoulder', clearance: 0.022 * S, strapWidth: 0.032 * S, strapThick: 0.010 * S, inBackMountSpace: false
            });
            const strapMesh = makeMesh(`trauma_pack_strap_${sgn > 0 ? 'l' : 'r'}`, strapGeo, matLeather);
            strapMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
            trunk.upperTorsoHost.add(strapMesh);
            strapGeo.dispose();
        }

        const beaconBaseGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.020 * S, 0.018 * S], [0, 0.018 * S]], 12);
        const beaconBase = makeMesh('trauma_pack_beacon_base', beaconBaseGeo, matMetal);
        beaconBase.position.set(L.packW * 0.30, packY + L.packH * 0.51, packZ - 0.01 * S);
        trunk.upperTorsoHost.add(beaconBase);
        beaconBaseGeo.dispose();

        const beaconLensGeo = makeLatheProfile([[0, 0], [0.017 * S, 0], [0.015 * S, 0.024 * S], [0.008 * S, 0.032 * S], [0, 0.034 * S]], 12);
        const beaconLens = makeMesh('trauma_pack_beacon_lens', beaconLensGeo, matBeacon, false);
        beaconLens.position.set(L.packW * 0.30, packY + L.packH * 0.525, packZ - 0.01 * S);
        trunk.upperTorsoHost.add(beaconLens);
        beaconLensGeo.dispose();

        mountSurfaceDecal('trauma_pack_back_decal', packBody, matBackBadgeDecal, [L.packW * 0.76, L.packH * 0.32], {
            face: '-z', surfaceOffset: 0.005, offsetUV: [0, 0.025 * S]
        });
    } else {
        const backPlateGeo = makeRoundedBox(L.torsoW * 0.74, 0.16 * S, 0.024 * S, 0.010 * S, 2, 2.3);
        const backPlate = markNamedPart(makeMesh('vest_back_yoke', backPlateGeo, matVest));
        backPlate.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.62), -(L.torsoD * 0.5 + 0.026 * S));
        trunk.upperTorsoHost.add(backPlate);
        backPlateGeo.dispose();
        mountSurfaceDecal('vest_back_ems_decal', backPlate, matBackBadgeDecal, [L.torsoW * 0.64, 0.115 * S], {
            face: '-z', surfaceOffset: 0.005
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: 1, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.56, 0.05 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tool']
    });

    addAutoCollider(animGroup, { name: 'col_paramedic_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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