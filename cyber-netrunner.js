// Asset: cyber_netrunner | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: #1 humanoid_character | Rig: biped_humanoid | Vinyl Chibi Cyberpunk Hacker
export const meta = {
    id: 'cyber_netrunner',
    name: 'Cyberpunk Netrunner',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'articulated_visor'],
    sceneTags: ['character', 'cyberpunk', 'netrunner', 'hacker', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neon_cobalt', options: ['neon_cobalt', 'crimson_proxy', 'ghost_chrome'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.02, min: 0.88, max: 1.16, step: 0.07 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'cyber_visor', options: ['cyber_visor', 'combat_helm', 'neural_hood'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Neon Netrunner', values: { colorway: 'neon_cobalt', accentColor: '', buildWidth: 1.02, pauldronsTier: 2, headgearStyle: 'cyber_visor', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Street Runner', values: { colorway: 'ghost_chrome', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'cyber_visor', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Breacher', values: { colorway: 'crimson_proxy', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'combat_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Black-ICE Mode', values: { colorway: 'neon_cobalt', accentColor: '#00E5FF', buildWidth: 1.02, pauldronsTier: 2, headgearStyle: 'neural_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ghost Proxy', values: { colorway: 'crimson_proxy', accentColor: '#FF3B6B', buildWidth: 0.95, pauldronsTier: 3, headgearStyle: 'neural_hood', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cyber_data_blade', 'neon_hacking_deck', 'street_holo_kiosk', 'cyberpunk_hover_bike'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeCurvedPatch, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor, makeHoodShell,
        mountPivotAtLocal, registerJoint, registerStyleUpdater, registerMaterialEffect,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif, snapToSurface,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neon_cobalt', 'crimson_proxy', 'ghost_chrome'], 'neon_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.02);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['cyber_visor', 'combat_helm', 'neural_hood'], 'cyber_visor');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        neon_cobalt: { jacket: '#263650', suit: '#1E232E', leather: '#2A2F3A', metal: '#A8B8CA', skin: '#F4C6A8', hair: '#262B38', neon: '#00E5FF', visor: '#1A4B6E' },
        crimson_proxy: { jacket: '#7C2636', suit: '#20242E', leather: '#33282C', metal: '#C8B48A', skin: '#F2C1A0', hair: '#2B242A', neon: '#FF3B6B', visor: '#5C1E30' },
        ghost_chrome: { jacket: '#CDD6E0', suit: '#28303B', leather: '#3A424E', metal: '#8C9CAE', skin: '#F5CBB2', hair: '#2E3544', neon: '#FF9E2C', visor: '#2A3F52' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.neon_cobalt;
    const neonHex = resolveHex(accentColor, pal.neon);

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
        deckW: 0.18 * S,
        deckH: 0.22 * S,
        deckD: 0.072 * S,
        rEye: 0.065 * 0.42 * S
    });

    const matSkin = makeMat('mat_nr_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matJacket = makeMat('mat_nr_jacket', 'cloth_accent', { color: pal.jacket, roughness: 0.82, metalness: 0.04, microKind: 'cloth_fold' });
    const matSuit = makeMat('mat_nr_suit', 'secondary_trim', { color: pal.suit, roughness: 0.66, metalness: 0.08, microKind: 'carbon_weave' });
    const matLeather = makeMat('mat_nr_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_nr_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35, microKind: 'panel_lines' });
    const matHair = makeMat('mat_nr_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matVisor = makeMat('mat_nr_visor', 'glass_clear', {
        color: pal.visor, roughness: 0.10, metalness: 0.38, transparent: true, opacity: 0.78, depthWrite: false,
        emissive: neonHex, emissiveIntensity: nightMode ? 0.48 : 0.12,
        dayEmissive: neonHex, dayEmissiveIntensity: 0.12, nightEmissive: neonHex, nightEmissiveIntensity: 0.48, nightUseAccent: true
    });
    const matCore = makeMat('mat_nr_core', 'emissive_core', {
        color: neonHex, roughness: 0.14, metalness: 0.15,
        emissive: neonHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: neonHex, dayEmissiveIntensity: 0.38, nightEmissive: neonHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 1.2, pulseAmpRange: [0.85, 1.15] });

    const matDecalDeck = makeCanvasDecal('decal_nr_deck', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'cyber_hex', { bgColor: '#141922', primaryColor: '#2A384D', accentColor: neonHex, transparentBg: false });
        ctx.strokeStyle = neonHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#E8F4FF';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('NR-09 // ICE', w * 0.5, h * 0.34, w - 44);
        ctx.fillStyle = neonHex;
        ctx.font = 'bold 20px monospace';
        ctx.fillText('SYNC 99.4%', w * 0.5, h * 0.76, w - 44);
    }, { width: 256, height: 256, roughness: 0.24, metalness: 0.1, transparent: false, emissive: neonHex, emissiveIntensity: nightMode ? 0.75 : 0.18, dayEmissive: neonHex, dayEmissiveIntensity: 0.18, nightEmissive: neonHex, nightEmissiveIntensity: 0.75, nightUseAccent: true });

    const matDecalWrist = makeCanvasDecal('decal_nr_wrist', (ctx, w, h) => {
        ctx.fillStyle = '#0D131C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = neonHex;
        ctx.lineWidth = 5;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        for (let i = 0; i < 4; i++) {
            ctx.fillStyle = i === 0 ? neonHex : '#3B5875';
            ctx.fillRect(22, 26 + i * 24, w * (0.68 - i * 0.1), 12);
        }
        ctx.fillStyle = '#E8F4FF';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('BREACH >_', 22, h - 22, w - 44);
    }, { width: 256, height: 160, roughness: 0.18, metalness: 0.08, transparent: false, emissive: neonHex, emissiveIntensity: nightMode ? 0.9 : 0.28, dayEmissive: neonHex, dayEmissiveIntensity: 0.28, nightEmissive: neonHex, nightEmissiveIntensity: 0.9, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neon_cobalt;
        const g = rHex(applied.accentColor, p.neon);
        if (matByName.mat_nr_jacket) matByName.mat_nr_jacket.color.set(p.jacket);
        if (matByName.mat_nr_suit) matByName.mat_nr_suit.color.set(p.suit);
        if (matByName.mat_nr_leather) matByName.mat_nr_leather.color.set(p.leather);
        if (matByName.mat_nr_metal) matByName.mat_nr_metal.color.set(p.metal);
        if (matByName.mat_nr_hair) matByName.mat_nr_hair.color.set(p.hair);
        if (matByName.mat_nr_visor) {
            matByName.mat_nr_visor.color.set(p.visor);
            setDayEmissive(matByName.mat_nr_visor, g, 0.12);
            setNightEmissive(matByName.mat_nr_visor, g, 0.48);
        }
        if (matByName.mat_nr_core) {
            matByName.mat_nr_core.color.set(g);
            setDayEmissive(matByName.mat_nr_core, g, 0.38);
            setNightEmissive(matByName.mat_nr_core, g, 1.45);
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

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matSuit));
    trunk.torsoPivot.add(torsoMesh);

    const jacketGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.018 * S, openFrontDeg: 44, lapelFlare: 0.018 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('cyber_jacket', jacketGeo, matJacket)));
    jacketGeo.dispose();

    const chestRigGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.50, L.torsoH * 0.90, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S
    });
    const chestRig = markNamedPart(makeMesh('chest_rig_plate', chestRigGeo, matMetal));
    chestRig.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestRig);
    chestRigGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(makeMesh('waist_tech_belt', beltGeo, matLeather));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleHousing = makeMesh('belt_buckle_housing', makeRoundedBox(0.068 * S, 0.052 * S, 0.024 * S, 0.008 * S, 2, 2.5), matMetal);
    buckleHousing.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleHousing);
    const buckleLed = makeMesh('belt_buckle_led', makeRoundedBox(0.034 * S, 0.014 * S, 0.010 * S, 0.003 * S, 2, 2.2), matCore, false);
    buckleLed.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.011 * S);
    trunk.torsoPivot.add(buckleLed);

    const hipPouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -Math.PI * 0.48, 0.016 * S);
    const hipPouch = markNamedPart(makeMesh('hip_data_pouch', makeRoundedBox(0.048 * S, 0.088 * S, 0.068 * S, 0.012 * S, 2, 2.3), matLeather));
    hipPouch.position.set(hipPouchPos[0], hipPouchPos[1], hipPouchPos[2]);
    trunk.torsoPivot.add(hipPouch);
    const pouchClasp = makeMesh('hip_pouch_clasp', makeRoundedBox(0.016 * S, 0.022 * S, 0.028 * S, 0.004 * S, 2, 2.2), matMetal);
    pouchClasp.position.set(hipPouchPos[0] - 0.022 * S, hipPouchPos[1] + 0.014 * S, hipPouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.72, 0.010 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.09 * S, -1.25, 0.010 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.026 * S, strapWidth: 0.032 * S, strapThick: 0.009 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('bandolier_strap', strapGeo, matLeather)));
    strapGeo.dispose();

    const chestCenterPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0, 0.006 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [chestCenterPos[0], trunk.toUpperTorsoY(chestCenterPos[1]), chestCenterPos[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 0, spinAxis: 'z' }
    });
    const coreFrameGeo = makeRecessedPanel(0.076 * S, 0.068 * S, 0.024 * S, 0.012 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' });
    const coreFrame = markNamedPart(makeMesh('chest_core_frame', coreFrameGeo, matMetal));
    corePivot.add(coreFrame);
    coreFrameGeo.dispose();
    const coreCrystal = makeMesh('chest_core_crystal', makeRoundedBox(0.040 * S, 0.032 * S, 0.014 * S, 0.006 * S, 2, 2.3), matCore, false);
    coreCrystal.position.set(0, 0, 0.004 * S);
    corePivot.add(coreCrystal);

    const collarProfile = [
        [0.068 * S, 0], [0.088 * S, 0.008 * S], [0.098 * S, 0.034 * S],
        [0.104 * S, 0.072 * S], [0.092 * S, 0.076 * S], [0.078 * S, 0.038 * S], [0.066 * S, 0.006 * S], [0.068 * S, 0]
    ];
    const collarGeo = makeLatheProfile(collarProfile, 18, [1.14, 1.0, 1.06], 28);
    const techCollar = markNamedPart(makeMesh('tech_collar', collarGeo, matJacket));
    techCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.036 * S), -0.008 * S);
    trunk.upperTorsoHost.add(techCollar);
    collarGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const led = makeMesh(`collar_led_${side}`, makeRoundedBox(0.014 * S, 0.044 * S, 0.018 * S, 0.004 * S, 2, 2.2), matCore, false);
        led.position.set(sgn * 0.098 * S, trunk.toUpperTorsoY(L.torsoH + 0.006 * S), 0.032 * S);
        led.rotation.y = sgn * 0.42;
        trunk.upperTorsoHost.add(led);
    }

    const backSurfacePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, Math.PI, 0.002 * S);
    const backDeckZ = backSurfacePos[2] - L.deckD * 0.34;
    const backDeckY = trunk.toUpperTorsoY(L.torsoH * 0.62);
    const backDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.018 * S, 2, 2.4, 0.92), 0.10);
    const backDeck = markNamedPart(makeMesh('back_neural_deck', backDeckGeo, matMetal));
    backDeck.position.set(0, backDeckY, backDeckZ);
    trunk.upperTorsoHost.add(backDeck);
    backDeckGeo.dispose();

    mountSurfaceDecal('decal_back_deck', backDeck, matDecalDeck, [L.deckW * 0.74, L.deckH * 0.68], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    for (let i = 0; i < 3; i++) {
        const nodeY = trunk.toUpperTorsoY(L.torsoH * (0.34 - i * 0.085));
        const backSlice = torsoSpec.evalOuterAtY(L.torsoH * (0.34 - i * 0.085), 0.004 * S);
        const vNode = makeMesh(`spine_node_${i + 1}`, makeRoundedBox((0.068 - i * 0.008) * S, 0.028 * S, 0.030 * S, 0.007 * S, 2, 2.3), matMetal);
        vNode.position.set(0, nodeY, backSlice.cz - backSlice.rz - 0.006 * S);
        trunk.upperTorsoHost.add(vNode);
        const vLed = makeMesh(`spine_led_${i + 1}`, makeRoundedBox((0.032 - i * 0.004) * S, 0.010 * S, 0.010 * S, 0.003 * S, 2, 2.2), matCore, false);
        vLed.position.set(0, nodeY, backSlice.cz - backSlice.rz - 0.019 * S);
        trunk.upperTorsoHost.add(vLed);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cablePts = [
            [sgn * 0.056 * S, backDeckY + L.deckH * 0.36, backDeckZ + 0.010 * S],
            [sgn * 0.082 * S, trunk.toUpperTorsoY(L.torsoH * 0.90), backDeckZ - 0.018 * S],
            [sgn * 0.064 * S, trunk.toUpperTorsoY(L.torsoH + 0.018 * S), -0.058 * S]
        ];
        const cableGeo = makeTaperedTube(cablePts, [0.011 * S, 0.009 * S, 0.008 * S], 12, 8);
        trunk.upperTorsoHost.add(makeMesh(`neural_cable_${side}`, cableGeo, matSuit));
        cableGeo.dispose();
    }

    const antBaseX = L.deckW * 0.36;
    const antBaseY = backDeckY + L.deckH * 0.44;
    const antMastGeo = makeTaperedTube([
        [antBaseX, antBaseY, backDeckZ],
        [antBaseX + 0.028 * S, antBaseY + 0.14 * S, backDeckZ - 0.024 * S],
        [antBaseX + 0.044 * S, antBaseY + 0.25 * S, backDeckZ - 0.042 * S]
    ], [0.010 * S, 0.007 * S, 0.004 * S], 10, 8);
    trunk.upperTorsoHost.add(markNamedPart(makeMesh('deck_antenna_mast', antMastGeo, matMetal)));
    antMastGeo.dispose();
    const antTip = makeMesh('deck_antenna_tip', new THREE.SphereGeometry(0.011 * S, 10, 8), matCore, false);
    antTip.position.set(antBaseX + 0.044 * S, antBaseY + 0.254 * S, backDeckZ - 0.042 * S);
    trunk.upperTorsoHost.add(antTip);

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: neonHex, pupilShape: 'round', highlightStyle: 'anime_dual', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22 });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'upturned_cute', mouthStyle: 'stoic_line'
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const jackPt = evalVinylHeadPoint(L.headH, sgn * 88, -4, 0.004 * S);
        const jack = makeMesh(`neural_jack_${side}`, makeRoundedBox(0.024 * S, 0.052 * S, 0.052 * S, 0.008 * S, 2, 2.3), matMetal);
        jack.position.set(jackPt[0], headCenterY + jackPt[1], jackPt[2]);
        trunk.headPivot.add(jack);
        const jackLed = makeMesh(`neural_jack_led_${side}`, makeRoundedBox(0.008 * S, 0.026 * S, 0.026 * S, 0.003 * S, 2, 2.2), matCore, false);
        jackLed.position.set(jackPt[0] + sgn * 0.011 * S, headCenterY + jackPt[1], jackPt[2]);
        trunk.headPivot.add(jackLed);
    }

    const visorPivotOrigin = [0, 0.06 * S, 0.02 * S];
    const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [0, headCenterY + visorPivotOrigin[1], visorPivotOrigin[2]], {
        role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-62, 0] }
    });

    if (headgearStyle === 'combat_helm') {
        const hairUnder = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hairUnder.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hairUnder.group);

        const helmCfg = { style: 'combat_helm', expand: 0.018 * S, wallThick: 0.016 * S, faceOpenHalfWDeg: 58, faceTopElevDeg: 24, faceBotElevDeg: -16, chinGuard: false };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('cyber_helmet', helmGeo, matJacket));
        helmMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'combat_goggle', pivotOrigin: visorPivotOrigin });
        visorPivot.add(markNamedPart(makeMesh('cyber_visor_glass', visorGeo, matVisor, false)));
        visorGeo.dispose();
    } else if (headgearStyle === 'neural_hood') {
        const hairUnder = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hairUnder.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hairUnder.group);

        const hoodGeo = makeHoodShell(L.headH, { style: 'assassin_cowl', expand: 0.022 * S, faceOpenHalfWDeg: 54, browOverhang: 0.026 * S });
        const hoodMesh = markNamedPart(makeMesh('neural_hood', hoodGeo, matJacket));
        hoodMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, {
            style: 'combat_helm', visorStyle: 'combat_goggle', expand: 0.012 * S,
            faceOpenHalfWDeg: 52, faceTopElevDeg: 18, faceBotElevDeg: -10, pivotOrigin: visorPivotOrigin
        });
        visorPivot.add(markNamedPart(makeMesh('cyber_visor_glass', visorGeo, matVisor, false)));
        visorGeo.dispose();
    } else {
        const hairHero = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { hasAhoge: true });
        hairHero.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hairHero.group);

        const visorGeo = makeHelmetVisor(L.headH, {
            style: 'combat_helm', visorStyle: 'combat_goggle', expand: 0.014 * S,
            faceOpenHalfWDeg: 58, faceTopElevDeg: 20, faceBotElevDeg: -10, pivotOrigin: visorPivotOrigin
        });
        visorPivot.add(markNamedPart(makeMesh('cyber_visor_glass', visorGeo, matVisor, false)));
        visorGeo.dispose();
    }

    const headAntPt = evalVinylHeadPoint(L.headH, 86, 12, 0.014 * S);
    const headAnt = makeMesh('head_comms_antenna', new THREE.CylinderGeometry(0.004 * S, 0.007 * S, 0.14 * S, 8), matMetal);
    headAnt.position.set(headAntPt[0], headCenterY + headAntPt[1] + 0.06 * S, headAntPt[2] - 0.015 * S);
    headAnt.rotation.x = -0.22;
    trunk.headPivot.add(headAnt);

    const limbRefs = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matJacket, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        limbRefs[side === 'l' ? 'leftArm' : 'rightArm'] = arm;
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matMetal)));
        bracerGeo.dispose();

        if (side === 'l') {
            const wristDeck = markNamedPart(makeMesh('wrist_cyberdeck', makeRoundedBox(0.036 * S, 0.095 * S, 0.056 * S, 0.008 * S, 2, 2.3), matSuit));
            wristDeck.position.set(0.052 * S, -L.lowerArmLen * 0.56, 0.016 * S);
            arm.lowerAttachFrame.add(wristDeck);
            mountSurfaceDecal('decal_wrist_hud', wristDeck, matDecalWrist, [0.046 * S, 0.078 * S], {
                face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: arm.lowerAttachFrame
            });
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSuit, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-8, 40] } : { z: [-40, 8] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.68 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matMetal));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrim = makeMesh(`pauldron_led_${side}`, makeRoundedBox(0.048 * S, 0.012 * S, 0.018 * S, 0.003 * S, 2, 2.2), matCore, false);
            pTrim.position.set(sgn * (pW * 0.44), 0.038 * S, 0.032 * S);
            pPivot.add(pTrim);

            if (pauldronsTier >= 3) {
                const finGeo = makeRoundedBox(0.022 * S, 0.072 * S, 0.088 * S, 0.006 * S, 2, 2.3, 0.85);
                const fin = makeMesh(`pauldron_fin_${side}`, finGeo, matJacket);
                fin.position.set(sgn * (pW * 0.24), 0.056 * S, -0.020 * S);
                fin.rotation.z = -sgn * 0.22;
                pPivot.add(fin);
                finGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSuit, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        limbRefs[side === 'l' ? 'leftLeg' : 'rightLeg'] = leg;
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.02, yEndFrac: 0.28, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.004 * S });
        leg.lowerAttachFrame.add(makeMesh(`knee_guard_${side}`, kneeGeo, matMetal));
        kneeGeo.dispose();

        if (side === 'r') {
            const holster = markNamedPart(makeMesh('thigh_shard_holster', makeRoundedBox(0.040 * S, 0.105 * S, 0.068 * S, 0.010 * S, 2, 2.3), matLeather));
            holster.position.set(-0.070 * S, -L.upperLegLen * 0.48, 0.008 * S);
            leg.upperAttachFrame.add(holster);
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matHair, hardware: matMetal }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), backDeckZ - L.deckD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-(L.shoulderHalfW + 0.02 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.09 * S), -0.02 * S], [0, 0, 0], {
        accepts: ['weapon_ranged', 'tool']
    });
    addSocket('thigh_holster_r', limbRefs.rightLeg.upperBone, [-0.088 * S, -L.upperLegLen * 0.48, 0.01 * S], [0, 0, 0], {
        accepts: ['weapon_ranged', 'weapon_melee', 'tool']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.hipSpreadX + 0.09 * S, 0.08 * S, 0.02 * S], [0, 0, 0], {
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