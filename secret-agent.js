// Asset: secret_agent | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Secret Agent: tailored suit, optional trench coat, covert earpiece, eyewear, spy watch & holster.
export const meta = {
    id: 'secret_agent',
    name: 'Secret Agent',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'spy', 'secret_agent', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tuxedo_noir', options: ['tuxedo_noir', 'mi6_navy', 'desert_covert'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.14, step: 0.06 },
        headgearStyle: { type: 'select', group: 'structure', default: 'sunglasses', options: ['sunglasses', 'earpiece_only', 'tactical_visor'] },
        hasTrenchCoat: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Noir Operative', values: { colorway: 'tuxedo_noir', accentColor: '', buildWidth: 1.0, headgearStyle: 'sunglasses', hasTrenchCoat: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Undercover Suit', values: { colorway: 'mi6_navy', accentColor: '', buildWidth: 0.9, headgearStyle: 'earpiece_only', hasTrenchCoat: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Field Agent', values: { colorway: 'mi6_navy', accentColor: '', buildWidth: 1.14, headgearStyle: 'tactical_visor', hasTrenchCoat: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Ops', values: { colorway: 'tuxedo_noir', accentColor: '#00E5FF', buildWidth: 1.0, headgearStyle: 'tactical_visor', hasTrenchCoat: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Handler', values: { colorway: 'desert_covert', accentColor: '#FF9E2C', buildWidth: 0.96, headgearStyle: 'sunglasses', hasTrenchCoat: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['silenced_spy_pistol', 'armored_intel_briefcase', 'covert_comms_watch', 'embassy_sedan'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeTaperedTube, makeSubdividedSheet, makeVinylHead,
        evalVinylHeadPoint, makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, bindAutoSkinByAxis,
        snapToSurface, registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tuxedo_noir', 'mi6_navy', 'desert_covert'], 'tuxedo_noir');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.9, 1.14, 1.0);
    const headgearStyle = pick(options.headgearStyle, ['sunglasses', 'earpiece_only', 'tactical_visor'], 'sunglasses');
    const hasTrenchCoat = options.hasTrenchCoat !== undefined ? Boolean(options.hasTrenchCoat) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, headgearStyle, hasTrenchCoat, nightMode, scale: S });

    const PALETTES = {
        tuxedo_noir: { suit: '#262A34', coat: '#333A47', shirt: '#EEF2F7', tie: '#C93B4B', leather: '#2B2523', metal: '#B8C4D0', skin: '#F4C6A8', hair: '#262A34', tech: '#00E5FF', lens: '#1B2430' },
        mi6_navy: { suit: '#24344D', coat: '#3B4F6B', shirt: '#F4F6FA', tie: '#2F6FD6', leather: '#4A3222', metal: '#D4A24C', skin: '#F2C1A0', hair: '#3B2820', tech: '#3FB950', lens: '#1C2C3B' },
        desert_covert: { suit: '#7D6A54', coat: '#B59F7E', shirt: '#F7F1E3', tie: '#6E4726', leather: '#5A3A22', metal: '#D4A24C', skin: '#EBC0A1', hair: '#33251D', tech: '#FF9E2C', lens: '#33281E' }
    };

    inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.tuxedo_noir;
    const techHex = resolveHex(accentColor, pal.tech);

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
        hasTrenchCoat
    });

    const matSkin = makeMat('mat_agent_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_agent_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0, transparent: true, opacity: 0.32, depthWrite: false });
    const matSuit = makeMat('mat_agent_suit', 'cloth_accent', { color: pal.suit, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matCoat = makeMat('mat_agent_coat', 'primary_surface', { color: pal.coat, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matShirt = makeMat('mat_agent_shirt', 'secondary_trim', { color: pal.shirt, roughness: 0.78, metalness: 0.01, microKind: 'cloth_fold' });
    const matTie = makeMat('mat_agent_tie', 'cloth_accent', { color: pal.tie, roughness: 0.56, metalness: 0.04 });
    const matLeather = makeMat('mat_agent_leather', 'secondary_trim', { color: pal.leather, roughness: 0.66, metalness: 0.05, microKind: 'leather' });
    const matMetal = makeMat('mat_agent_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_agent_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGlass = makeMat('mat_agent_lens', 'glass_clear', { color: pal.lens, roughness: 0.10, metalness: 0.32, transparent: true, opacity: 0.82, depthWrite: false, side: THREE.FrontSide });
    const matTech = makeMat('mat_agent_tech', 'emissive_core', {
        color: techHex, roughness: 0.14, metalness: 0.14,
        emissive: techHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: techHex, dayEmissiveIntensity: 0.35, nightEmissive: techHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matTech, { pulseHz: 1.4, pulseAmpRange: [0.85, 1.15] });

    const matWatchDial = makeCanvasDecal('mat_watch_dial', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#18202B';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = techHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx, cy - rad * 0.54);
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rad * 0.42, cy + rad * 0.12);
        ctx.stroke();
        ctx.fillStyle = techHex;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.06, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.14, emissive: techHex, dayEmissive: techHex, dayEmissiveIntensity: 0.25, nightEmissive: techHex, nightEmissiveIntensity: 1.15, nightUseAccent: true });

    const matIdDecal = makeCanvasDecal('mat_agent_id_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F4F7FB';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#24344D';
        ctx.fillRect(0, 0, w, h * 0.26);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.round(h * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('AGENT 07', w * 0.5, h * 0.18, w * 0.84);
        ctx.fillStyle = '#B8C4D0';
        ctx.fillRect(w * 0.12, h * 0.34, w * 0.32, h * 0.44);
        ctx.fillStyle = '#333A47';
        ctx.fillRect(w * 0.50, h * 0.38, w * 0.38, h * 0.08);
        ctx.fillRect(w * 0.50, h * 0.52, w * 0.30, h * 0.07);
        ctx.fillStyle = techHex;
        ctx.fillRect(w * 0.50, h * 0.66, w * 0.36, h * 0.08);
    }, { width: 256, height: 192, transparent: false, roughness: 0.36 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tuxedo_noir;
        const tHex = rHex(applied.accentColor, p.tech);
        if (matByName.mat_agent_suit) matByName.mat_agent_suit.color.set(p.suit);
        if (matByName.mat_agent_coat) matByName.mat_agent_coat.color.set(p.coat);
        if (matByName.mat_agent_shirt) matByName.mat_agent_shirt.color.set(p.shirt);
        if (matByName.mat_agent_tie) matByName.mat_agent_tie.color.set(p.tie);
        if (matByName.mat_agent_leather) matByName.mat_agent_leather.color.set(p.leather);
        if (matByName.mat_agent_metal) matByName.mat_agent_metal.color.set(p.metal);
        if (matByName.mat_agent_hair) matByName.mat_agent_hair.color.set(p.hair);
        if (matByName.mat_agent_lens) matByName.mat_agent_lens.color.set(p.lens);
        if (matByName.mat_agent_tech) {
            matByName.mat_agent_tech.color.set(tHex);
            setDayEmissive(matByName.mat_agent_tech, tHex, 0.35);
            setNightEmissive(matByName.mat_agent_tech, tHex, 1.45);
        }
        if (matByName.mat_watch_dial) {
            setDayEmissive(matByName.mat_watch_dial, tHex, 0.25);
            setNightEmissive(matByName.mat_watch_dial, tHex, 1.15);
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

    const torsoMesh = markNamedPart(makeMesh('agent_shirt_torso', torsoSpec.makeTorsoGeo(), matShirt));
    trunk.torsoPivot.add(torsoMesh);

    const jacketGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        openFrontDeg: 28, clearance: 0.013 * S, thickness: 0.015 * S, lapelFlare: 0.014 * S, hemFlare: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('agent_suit_jacket', jacketGeo, matSuit)));
    jacketGeo.dispose();

    if (L.hasTrenchCoat) {
        const coatGeo = makeConformedGarmentShell(torsoSpec, 0.0 * S, L.torsoH * 0.92, {
            openFrontDeg: 52, clearance: 0.028 * S, thickness: 0.016 * S, lapelFlare: 0.018 * S, hemFlare: 0.026 * S
        });
        trunk.torsoPivot.add(markNamedPart(makeMesh('agent_trench_coat', coatGeo, matCoat)));
        coatGeo.dispose();

        const coattailPivot = makeBonePivot('coattail_pivot', trunk.hipsPivot, [0, 0.045 * S, -(Math.max(hipSlice.rz, 0.10 * S) + 0.014 * S)], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 40], z: [-16, 16] }
        });
        const coattailGeo = makeSubdividedSheet(pelvisW * 1.16, 0.34 * S, 0.014 * S, {
            segX: 10, segY: 8, topWidthRatio: 0.94, bottomWidthRatio: 1.18,
            curveZ: -0.045 * S, wrapCurvX: 1.2, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
        });
        const coattailRig = bindAutoSkinByAxis('agent_coattail', coattailGeo, matCoat, {
            boneCount: 3, bonePrefix: 'coattail', axis: 'y', invert: true, pinRoot: true, parent: coattailPivot
        });
        coattailRig.mesh.receiveShadow = false;
        coattailGeo.dispose();

        const stormPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, Math.PI, 0.004 * S);
        const stormFlap = makeMesh('trench_storm_flap', makeRoundedBox(L.torsoW * 0.78, 0.12 * S, 0.020 * S, 0.008 * S, 2, 2.3), matCoat);
        stormFlap.position.set(0, trunk.toUpperTorsoY(stormPos[1]), stormPos[2] - 0.004 * S);
        trunk.upperTorsoHost.add(stormFlap);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const ep = makeMesh(`trench_epaulette_${side}`, makeRoundedBox(0.088 * S, 0.014 * S, 0.040 * S, 0.005 * S, 2, 2.4), matCoat);
            ep.position.set(sgn * (L.shoulderHalfW * 0.72), trunk.toUpperTorsoY(L.torsoH * 0.96), 0);
            ep.rotation.z = -sgn * 0.14;
            trunk.upperTorsoHost.add(ep);
            const epBtn = makeMesh(`trench_epaulette_btn_${side}`, new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.010 * S, 8), matMetal);
            epBtn.position.set(sgn * (L.shoulderHalfW * 0.56), trunk.toUpperTorsoY(L.torsoH * 0.975), 0);
            trunk.upperTorsoHost.add(epBtn);
        }
    }

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.125 * S, { overOuterGarment: true, thickness: 0.014 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('agent_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 0, 0.004 * S);
    const buckle = makeMesh('agent_belt_buckle', makeRoundedBox(0.052 * S, 0.044 * S, 0.020 * S, 0.007 * S, 2, 2.5), matMetal);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);

    const tieTop = torsoSpec.evalSurfaceAt(L.torsoH * 0.89, 0, 0.012 * S);
    const tieBot = torsoSpec.evalSurfaceAt(L.torsoH * 0.24, 0, 0.014 * S);
    const tieKnot = makeMesh('necktie_knot', makeRoundedBox(0.036 * S, 0.034 * S, 0.022 * S, 0.008 * S, 2, 2.4), matTie);
    tieKnot.position.set(0, trunk.toUpperTorsoY(tieTop[1]), tieTop[2]);
    trunk.upperTorsoHost.add(tieKnot);

    const tieBlade = makeMesh('necktie_blade', makeRoundedBox(0.038 * S, L.torsoH * 0.62, 0.014 * S, 0.006 * S, 2, 2.4, 0.72), matTie);
    tieBlade.position.set(0, trunk.toUpperTorsoY((tieTop[1] + tieBot[1]) * 0.5), (tieTop[2] + tieBot[2]) * 0.5);
    trunk.upperTorsoHost.add(tieBlade);

    const tieClip = makeMesh('necktie_clip', makeRoundedBox(0.044 * S, 0.010 * S, 0.018 * S, 0.003 * S, 2, 2.4), matMetal);
    tieClip.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.56), tieTop[2] + 0.005 * S);
    trunk.upperTorsoHost.add(tieClip);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const collarWing = makeMesh(`shirt_collar_${side}`, makeRoundedBox(0.054 * S, 0.044 * S, 0.048 * S, 0.010 * S, 2, 2.3), matShirt);
        collarWing.position.set(sgn * 0.044 * S, trunk.toUpperTorsoY(L.torsoH * 0.95), 0.036 * S);
        collarWing.rotation.set(0.22, -sgn * 0.42, sgn * 0.16);
        trunk.upperTorsoHost.add(collarWing);
    }

    const pSqPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.74, 0.48, 0.004 * S);
    const pocketSquare = makeMesh('pocket_square_l', makeRoundedBox(0.046 * S, 0.018 * S, 0.014 * S, 0.004 * S, 2, 2.4), matShirt);
    pocketSquare.position.set(pSqPos[0], trunk.toUpperTorsoY(pSqPos[1]), pSqPos[2]);
    pocketSquare.rotation.set(0, 0.44, -0.14);
    trunk.upperTorsoHost.add(pocketSquare);

    const strapGeo = makeTorsoConformedStrap(torsoSpec, [0.11 * S, L.torsoH * 0.90, 0.02 * S], [-0.15 * S, 0.12 * S, 0.02 * S], {
        mode: 'cross_chest', clearance: L.hasTrenchCoat ? 0.046 * S : 0.030 * S, strapWidth: 0.026 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('holster_harness_strap', strapGeo, matLeather)));
    strapGeo.dispose();

    const holsterPos = torsoSpec.evalOuterSurfaceAt(0.18 * S, -1.42, 0.008 * S);
    const holsterBody = makeMesh('side_holster_r', makeRoundedBox(0.038 * S, 0.11 * S, 0.068 * S, 0.010 * S, 2, 2.3), matLeather);
    holsterBody.position.set(holsterPos[0], holsterPos[1], holsterPos[2]);
    holsterBody.rotation.set(0.18, 0, -0.08);
    trunk.torsoPivot.add(holsterBody);

    const badgePos = torsoSpec.evalOuterSurfaceAt(0.11 * S, 1.15, 0.008 * S);
    const idHolder = makeMesh('agent_id_holder', makeRoundedBox(0.056 * S, 0.044 * S, 0.014 * S, 0.004 * S, 2, 2.4), matLeather);
    idHolder.position.set(badgePos[0], badgePos[1], badgePos[2]);
    idHolder.rotation.y = 1.05;
    trunk.torsoPivot.add(idHolder);
    mountSurfaceDecal('agent_id_card_face', idHolder, matIdDecal, [0.048 * S, 0.036 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const backPackPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.36, Math.PI, 0.014 * S);
    const backComms = markNamedPart(makeMesh('back_comms_pack', makeRoundedBox(0.15 * S, 0.13 * S, 0.056 * S, 0.014 * S, 2, 2.4), matLeather));
    backComms.position.set(0, trunk.toUpperTorsoY(backPackPos[1]), backPackPos[2] - 0.018 * S);
    trunk.upperTorsoHost.add(backComms);

    const backCommsLed = makeMesh('back_comms_led', makeRoundedBox(0.042 * S, 0.012 * S, 0.012 * S, 0.004 * S, 2, 2.4), matTech, false);
    backCommsLed.position.set(0.032 * S, trunk.toUpperTorsoY(backPackPos[1] + 0.036 * S), backPackPos[2] - 0.044 * S);
    trunk.upperTorsoHost.add(backCommsLed);

    const backAntenna = makeMesh('back_comms_antenna', new THREE.CylinderGeometry(0.004 * S, 0.006 * S, 0.11 * S, 8), matMetal);
    backAntenna.position.set(-0.048 * S, trunk.toUpperTorsoY(backPackPos[1] + 0.095 * S), backPackPos[2] - 0.022 * S);
    trunk.upperTorsoHost.add(backAntenna);

    for (const sgn of [-1, 1]) {
        const clasp = makeMesh(`back_comms_clasp_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.022 * S, 0.046 * S, 0.014 * S, 0.004 * S, 2, 2.4), matMetal);
        clasp.position.set(sgn * 0.042 * S, trunk.toUpperTorsoY(backPackPos[1] - 0.008 * S), backPackPos[2] - 0.044 * S);
        trunk.upperTorsoHost.add(clasp);
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.055 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('agent_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.062 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: colorway === 'desert_covert' ? '#6E4726' : '#2F6FD6',
            pupilShape: 'round', highlightStyle: 'single', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
        const blush = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.020 * S, 10, 8), matBlush, false);
        blush.scale.set(1.3, 0.65, 0.3);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: 0.001 * S });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
    });

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, { hasAhoge: false });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    const earPt = evalVinylHeadPoint(L.headH, -88, -5, 0.010 * S);
    const earPod = markNamedPart(makeMesh('comms_earpiece_r', makeRoundedBox(0.022 * S, 0.036 * S, 0.024 * S, 0.007 * S, 2, 2.4), matLeather));
    earPod.position.set(earPt[0], L.headH * 0.46 + earPt[1], earPt[2]);
    trunk.headPivot.add(earPod);

    const earLed = makeMesh('comms_earpiece_led_r', new THREE.SphereGeometry(0.006 * S, 8, 6), matTech, false);
    earLed.position.set(earPt[0] - 0.011 * S, L.headH * 0.46 + earPt[1] + 0.005 * S, earPt[2] + 0.006 * S);
    trunk.headPivot.add(earLed);

    const coilPts = [
        [earPt[0] - 0.004 * S, L.headH * 0.46 + earPt[1] - 0.016 * S, earPt[2] - 0.004 * S],
        [earPt[0] + 0.012 * S, L.headH * 0.46 + earPt[1] - 0.068 * S, earPt[2] - 0.024 * S],
        [earPt[0] + 0.048 * S, 0.02 * S, -0.028 * S]
    ];
    const earCoil = makeMesh('comms_earpiece_coil', makeTaperedTube(coilPts, [0.0045 * S, 0.004 * S, 0.004 * S], 10, 6), matMetal);
    trunk.headPivot.add(earCoil);

    if (headgearStyle === 'sunglasses') {
        const bridgePt = evalVinylHeadPoint(L.headH, 0, -2, 0.024 * S);
        const shadesBridge = markNamedPart(makeMesh('spy_shades_bridge', makeRoundedBox(0.042 * S, 0.014 * S, 0.016 * S, 0.004 * S, 2, 2.4), matMetal));
        shadesBridge.position.set(bridgePt[0], L.headH * 0.46 + bridgePt[1], bridgePt[2]);
        trunk.headPivot.add(shadesBridge);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const lensPt = evalVinylHeadPoint(L.headH, sgn * 22, -3, 0.024 * S);
            const templePt = evalVinylHeadPoint(L.headH, sgn * 84, 1, 0.012 * S);
            const frame = makeMesh(`spy_shades_frame_${side}`, makeRoundedBox(0.094 * S, 0.058 * S, 0.014 * S, 0.014 * S, 2, 2.4), matMetal);
            frame.position.set(lensPt[0], L.headH * 0.46 + lensPt[1], lensPt[2]);
            frame.rotation.y = sgn * 0.22;
            trunk.headPivot.add(frame);

            const lens = makeMesh(`spy_shades_lens_${side}`, makeRoundedBox(0.080 * S, 0.046 * S, 0.018 * S, 0.012 * S, 2, 2.4), matGlass, false);
            lens.position.set(lensPt[0], L.headH * 0.46 + lensPt[1], lensPt[2] + 0.002 * S);
            lens.rotation.y = sgn * 0.22;
            trunk.headPivot.add(lens);

            const temple = makeMesh(`spy_shades_temple_${side}`, makeTaperedTube([
                [lensPt[0] + sgn * 0.042 * S, L.headH * 0.46 + lensPt[1] + 0.014 * S, lensPt[2]],
                [templePt[0], L.headH * 0.46 + templePt[1], templePt[2]],
                [templePt[0], L.headH * 0.46 + templePt[1] - 0.024 * S, templePt[2] - 0.022 * S]
            ], [0.006 * S, 0.0055 * S, 0.005 * S], 8, 6), matMetal);
            trunk.headPivot.add(temple);
        }
    } else if (headgearStyle === 'tactical_visor') {
        const hingeL = evalVinylHeadPoint(L.headH, 86, 4, 0.016 * S);
        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [0, L.headH * 0.46 + hingeL[1], hingeL[2]], {
            role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 0] }
        });
        const vFront = evalVinylHeadPoint(L.headH, 0, -2, 0.032 * S);
        const dzFront = vFront[2] - hingeL[2];
        const dyFront = vFront[1] - hingeL[1];

        const visorFrame = markNamedPart(makeMesh('tactical_visor_frame', makeRoundedBox(L.headRx * 1.94, 0.078 * S, 0.026 * S, 0.014 * S, 2, 2.3), matLeather));
        visorFrame.position.set(0, dyFront, dzFront);
        visorPivot.add(visorFrame);

        const visorLens = makeMesh('tactical_visor_lens', makeRoundedBox(L.headRx * 1.76, 0.056 * S, 0.020 * S, 0.010 * S, 2, 2.4), matGlass, false);
        visorLens.position.set(0, dyFront, dzFront + 0.008 * S);
        visorPivot.add(visorLens);

        const hudStrip = makeMesh('tactical_visor_hud', makeRoundedBox(L.headRx * 1.48, 0.012 * S, 0.012 * S, 0.004 * S, 2, 2.4), matTech, false);
        hudStrip.position.set(0, dyFront + 0.010 * S, dzFront + 0.016 * S);
        visorPivot.add(hudStrip);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const arm = makeMesh(`tactical_visor_arm_${side}`, makeTaperedTube([
                [sgn * hingeL[0], 0, 0],
                [sgn * (L.headRx * 0.94), dyFront, dzFront - 0.004 * S]
            ], [0.012 * S, 0.010 * S], 6, 8), matMetal);
            visorPivot.add(arm);
        }
    } else {
        const micPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.78, -0.45, 0.008 * S);
        const lapelMic = makeMesh('lapel_mic_clip', makeRoundedBox(0.024 * S, 0.034 * S, 0.018 * S, 0.005 * S, 2, 2.4), matLeather);
        lapelMic.position.set(micPos[0], trunk.toUpperTorsoY(micPos[1]), micPos[2]);
        lapelMic.rotation.y = -0.35;
        trunk.upperTorsoHost.add(lapelMic);
        const lapelMicLed = makeMesh('lapel_mic_led', new THREE.SphereGeometry(0.005 * S, 8, 6), matTech, false);
        lapelMicLed.position.set(micPos[0], trunk.toUpperTorsoY(micPos[1] + 0.010 * S), micPos[2] + 0.010 * S);
        trunk.upperTorsoHost.add(lapelMicLed);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, L.hasTrenchCoat ? matCoat : matSuit, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.047 * S, rEnd: 0.041 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 19, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.72, yEndFrac: 0.96, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, cuffGeo, matShirt));
        cuffGeo.dispose();

        const cufflink = makeMesh(`cufflink_${side}`, new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.010 * S, 8), matMetal);
        cufflink.rotation.z = Math.PI * 0.5;
        cufflink.position.set(sgn * 0.050 * S, -L.lowerArmLen * 0.84, 0);
        arm.lowerAttachFrame.add(cufflink);

        if (side === 'l') {
            const watchBand = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.62, yEndFrac: 0.76, clearance: 0.016 * S, flareTop: 0.004 * S, flareBot: 0.004 * S });
            arm.lowerAttachFrame.add(makeMesh('spy_watch_band', watchBand, matMetal));
            watchBand.dispose();

            const rWatch = 0.022 * S;
            const watchBezel = markNamedPart(makeMesh('spy_watch_bezel', new THREE.CylinderGeometry(rWatch, rWatch * 1.04, 0.014 * S, 16), matMetal));
            watchBezel.rotation.z = -Math.PI * 0.5;
            watchBezel.position.set(0.054 * S, -L.lowerArmLen * 0.69, 0.010 * S);
            arm.lowerAttachFrame.add(watchBezel);
            mountSurfaceDecal('spy_watch_dial', watchBezel, matWatchDial, [rWatch * 1.72, rWatch * 1.72], {
                face: '+y', shape: 'circle', surfaceOffset: 0.0045
            });
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSuit, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.066 * S, rJoint: 0.055 * S, rEnd: 0.047 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const pantCuff = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.64, yEndFrac: 0.86, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.008 * S });
        leg.lowerAttachFrame.add(makeMesh(`trouser_cuff_${side}`, pantCuff, matSuit));
        pantCuff.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matHair, hardware: matMetal }, { leg, soleH: L.soleH, scale: S });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: 1, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_holster_r', trunk.hipsPivot, [-(pelvisW * 0.54), 0.04 * S, 0.02 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['weapon_ranged', 'tool']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.54, 0.04 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tool']
    });

    addAutoCollider(animGroup, { name: 'col_agent_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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