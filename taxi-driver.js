// Asset: taxi_driver | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl chibi urban taxi driver with cabbie cap, vest, checkered motifs, crossbody dispatch gear & 11/15-joint rig.
export const meta = {
    id: 'taxi_driver',
    name: 'Taxi Driver',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'taxi', 'driver', 'urban', 'city', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_nyc', options: ['classic_nyc', 'london_cab', 'night_shift'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.9, max: 1.22, step: 0.08 },
        headgearStyle: { type: 'select', group: 'structure', default: 'cabbie_cap', options: ['cabbie_cap', 'visor_shades', 'none'] },
        hasVest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Cabbie', values: { colorway: 'classic_nyc', accentColor: '', buildWidth: 1.06, headgearStyle: 'cabbie_cap', hasVest: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Off-Duty Compact', values: { colorway: 'classic_nyc', accentColor: '', buildWidth: 0.9, headgearStyle: 'none', hasVest: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Veteran Chauffeur', values: { colorway: 'london_cab', accentColor: '', buildWidth: 1.22, headgearStyle: 'cabbie_cap', hasVest: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Shift Cruiser', values: { colorway: 'night_shift', accentColor: '#00E5FF', buildWidth: 1.06, headgearStyle: 'visor_shades', hasVest: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sunny Shades', values: { colorway: 'london_cab', accentColor: '#FF9E2C', buildWidth: 0.98, headgearStyle: 'visor_shades', hasVest: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['yellow_city_taxi', 'taxi_dispatch_radio', 'city_bus_stop_shelter', 'traffic_light_pole'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeVinylHead, makeHelmetShell, evalVinylHeadPoint, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, makeTorsoConformedStrap,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_nyc', 'london_cab', 'night_shift'], 'classic_nyc');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.9, 1.22, 1.06);
    const headgearStyle = pick(options.headgearStyle, ['cabbie_cap', 'visor_shades', 'none'], 'cabbie_cap');
    const hasVest = options.hasVest !== undefined ? Boolean(options.hasVest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, headgearStyle, hasVest, nightMode, scale: S });

    const PALETTES = {
        classic_nyc: {
            vest: '#F2B705', shirt: '#DCE8F2', tie: '#2B313C', pants: '#2E3540',
            leather: '#4E3524', metal: '#D4A24C', skin: '#F4C6A8', hair: '#3B2820',
            cap: '#2E3440', led: '#00E5FF', stripe: '#22262E'
        },
        london_cab: {
            vest: '#2B3E5A', shirt: '#F5EFE0', tie: '#C93B4B', pants: '#262B34',
            leather: '#734829', metal: '#E0B050', skin: '#F2C1A0', hair: '#2B303A',
            cap: '#24344D', led: '#FF9E2C', stripe: '#F2B705'
        },
        night_shift: {
            vest: '#2D3442', shirt: '#CFD8E3', tie: '#F5A623', pants: '#222834',
            leather: '#2E2A28', metal: '#B4C0CC', skin: '#E8BCA0', hair: '#232732',
            cap: '#1E232D', led: '#00E5FF', stripe: '#F5A623'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.classic_nyc;
    const ledHex = resolveHex(accentColor, pal.led);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.245 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        rEye: 0.065 * 0.42 * S,
        rWatch: 0.022 * S,
        rBadge: 0.024 * S
    });

    const matSkin = makeMat('mat_driver_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_driver_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matShirt = makeMat('mat_driver_shirt', 'primary_surface', { color: pal.shirt, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matVest = makeMat('mat_driver_vest', 'cloth_accent', { color: pal.vest, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matTie = makeMat('mat_driver_tie', 'cloth_accent', { color: pal.tie, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold' });
    const matPants = makeMat('mat_driver_pants', 'secondary_trim', { color: pal.pants, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_driver_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matCap = makeMat('mat_driver_cap', 'cloth_accent', { color: pal.cap, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matMetal = makeMat('mat_driver_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_driver_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGlass = makeMat('mat_driver_glass', 'glass_clear', { color: '#1E2A38', roughness: 0.10, metalness: 0.38, transparent: true, opacity: 0.82, depthWrite: false });
    const matLed = makeMat('mat_driver_led', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.10,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.22, nightEmissive: ledHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalBackPatch = makeCanvasDecal('decal_taxi_back', (ctx, w, h) => {
        ctx.fillStyle = '#F2B705';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#22262E';
        ctx.lineWidth = 14;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        const sq = 24;
        for (let r = 0; r < 2; r++) {
            for (let c = 0; c < Math.floor((w - 36) / sq); c++) {
                ctx.fillStyle = (r + c) % 2 === 0 ? '#22262E' : '#FFF6E5';
                ctx.fillRect(18 + c * sq, 20 + r * sq, sq, sq);
                ctx.fillRect(18 + c * sq, h - 20 - (r + 1) * sq, sq, sq);
            }
        }
        ctx.fillStyle = '#1E222A';
        ctx.font = 'bold 78px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TAXI', w * 0.5, h * 0.5, w - 48);
    }, { width: 256, height: 256, roughness: 0.65, metalness: 0.04 });

    const decalIdBadge = makeCanvasDecal('decal_driver_id', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#F2B705';
        ctx.fillRect(0, 0, w, h * 0.32);
        ctx.fillStyle = '#22262E';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAB 42', w * 0.5, h * 0.17, w - 24);
        ctx.fillStyle = '#2F6FD6';
        ctx.beginPath();
        ctx.arc(w * 0.28, h * 0.64, w * 0.14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#2E3540';
        ctx.fillRect(w * 0.48, h * 0.52, w * 0.40, 16);
        ctx.fillRect(w * 0.48, h * 0.68, w * 0.30, 14);
    }, { width: 256, height: 192, roughness: 0.36, metalness: 0.06 });

    const decalWatchDial = makeCanvasDecal('decal_watch_dial', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#22262E';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.strokeStyle = '#22262E';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.5);
        ctx.lineTo(w * 0.5, h * 0.22);
        ctx.moveTo(w * 0.5, h * 0.5);
        ctx.lineTo(w * 0.72, h * 0.58);
        ctx.stroke();
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, 10, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.18, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_nyc;
        const g = rHex(applied.accentColor, p.led);
        if (matByName.mat_driver_vest) matByName.mat_driver_vest.color.set(p.vest);
        if (matByName.mat_driver_shirt) matByName.mat_driver_shirt.color.set(p.shirt);
        if (matByName.mat_driver_tie) matByName.mat_driver_tie.color.set(p.tie);
        if (matByName.mat_driver_pants) matByName.mat_driver_pants.color.set(p.pants);
        if (matByName.mat_driver_leather) matByName.mat_driver_leather.color.set(p.leather);
        if (matByName.mat_driver_cap) matByName.mat_driver_cap.color.set(p.cap);
        if (matByName.mat_driver_metal) matByName.mat_driver_metal.color.set(p.metal);
        if (matByName.mat_driver_led) {
            matByName.mat_driver_led.color.set(g);
            setDayEmissive(matByName.mat_driver_led, g, 0.22);
            setNightEmissive(matByName.mat_driver_led, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.205 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matPants);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('driver_torso_shirt', torsoSpec.makeTorsoGeo(), matShirt));
    trunk.torsoPivot.add(torsoMesh);

    if (hasVest) {
        const vestGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, L.torsoH * 0.93, {
            clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 32, lapelFlare: 0.012 * S, hemFlare: 0.016 * S
        });
        trunk.torsoPivot.add(markNamedPart(makeMesh('driver_taxi_vest', vestGeo, matVest)));
        vestGeo.dispose();

        for (const sgn of [-1, 1]) {
            const epPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, sgn * 1.15, 0.004 * S);
            const epGeo = makeRoundedBox(0.072 * S, 0.016 * S, 0.044 * S, 0.005 * S, 2, 2.4);
            const ep = makeMesh(`vest_epaulette_${sgn > 0 ? 'l' : 'r'}`, epGeo, matCap);
            ep.position.set(epPos[0] * 0.86, trunk.toUpperTorsoY(L.torsoH * 0.94), epPos[2] * 0.45);
            ep.rotation.z = -sgn * 0.16;
            trunk.upperTorsoHost.add(ep);
            epGeo.dispose();

            const btn = makeMesh(`epaulette_stud_${sgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.010 * S, 8), matMetal, false);
            btn.position.set(epPos[0] * 0.72, trunk.toUpperTorsoY(L.torsoH * 0.955), epPos[2] * 0.45);
            trunk.upperTorsoHost.add(btn);
        }

        const pocketPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, -0.44, 0.003 * S);
        const pocketGeo = makeRoundedBox(0.068 * S, 0.062 * S, 0.018 * S, 0.006 * S, 2, 2.5);
        const pocket = makeMesh('vest_chest_pocket', pocketGeo, matCap);
        pocket.position.set(pocketPos[0], trunk.toUpperTorsoY(pocketPos[1]), pocketPos[2]);
        pocket.rotation.y = -0.36;
        trunk.upperTorsoHost.add(pocket);
        pocketGeo.dispose();
    }

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.125 * S, { overOuterGarment: true, thickness: 0.015 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('driver_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 0, 0.002 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.048 * S, 0.022 * S, 0.008 * S, 2, 2.5), 0.12);
    const buckle = makeMesh('driver_belt_buckle', buckleGeo, matMetal);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const tieTop = torsoSpec.evalSurfaceAt(L.torsoH * 0.89, 0, 0.012 * S);
    const tieBot = torsoSpec.evalSurfaceAt(L.torsoH * 0.34, 0, 0.014 * S);
    const tieKnotGeo = makeRoundedBox(0.036 * S, 0.032 * S, 0.024 * S, 0.008 * S, 2, 2.4, 0.82);
    const tieKnot = makeMesh('driver_tie_knot', tieKnotGeo, matTie);
    tieKnot.position.set(0, trunk.toUpperTorsoY(tieTop[1]), tieTop[2]);
    trunk.upperTorsoHost.add(tieKnot);
    tieKnotGeo.dispose();

    const tiePts = [
        [0, 0], [0.014 * S, -0.02 * S], [0.024 * S, -0.17 * S],
        [0, -0.22 * S], [-0.024 * S, -0.17 * S], [-0.014 * S, -0.02 * S]
    ];
    const tieBladeGeo = makeBeveledExtrude(tiePts, 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 });
    const tieBlade = markNamedPart(makeMesh('driver_necktie', tieBladeGeo, matTie));
    tieBlade.position.set(0, trunk.toUpperTorsoY(tieTop[1] - 0.010 * S), (tieTop[2] + tieBot[2]) * 0.5 + 0.004 * S);
    trunk.upperTorsoHost.add(tieBlade);
    tieBladeGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.076 * S, 0.014 * S],
        [0.072 * S, 0.042 * S], [0.062 * S, 0.046 * S], [0, 0.046 * S]
    ], 16);
    const shirtCollar = makeMesh('shirt_collar_ring', collarGeo, matShirt);
    shirtCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(shirtCollar);
    collarGeo.dispose();

    for (const sgn of [-1, 1]) {
        const wingGeo = makeRoundedBox(0.044 * S, 0.028 * S, 0.016 * S, 0.005 * S, 2, 2.4);
        const wing = makeMesh(`collar_point_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matShirt);
        wing.position.set(sgn * 0.036 * S, trunk.toUpperTorsoY(L.torsoH - 0.006 * S), 0.068 * S);
        wing.rotation.set(0.18, sgn * 0.38, -sgn * 0.24);
        trunk.upperTorsoHost.add(wing);
        wingGeo.dispose();
    }

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.85, 0.004 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.09 * S, -1.35, 0.004 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', inBackMountSpace: false, clearance: 0.022 * S,
        strapWidth: 0.032 * S, strapThick: 0.009 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('dispatch_cross_strap', strapGeo, matLeather)));
    strapGeo.dispose();

    const badgePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0.42, 0.014 * S);
    const badgeFrameGeo = makeRoundedBox(0.072 * S, 0.054 * S, 0.012 * S, 0.004 * S, 2, 2.4);
    const badgeFrame = markNamedPart(makeMesh('driver_id_badge', badgeFrameGeo, matMetal));
    badgeFrame.position.set(badgePos[0], trunk.toUpperTorsoY(badgePos[1]), badgePos[2]);
    badgeFrame.rotation.y = 0.34;
    trunk.upperTorsoHost.add(badgeFrame);
    badgeFrameGeo.dispose();
    mountSurfaceDecal('driver_id_decal', badgeFrame, decalIdBadge, [0.062 * S, 0.044 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const micPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.78, 0.68, 0.018 * S);
    const micGeo = makeRoundedBox(0.036 * S, 0.052 * S, 0.024 * S, 0.007 * S, 2, 2.5);
    const micMesh = makeMesh('shoulder_radio_mic', micGeo, matCap);
    micMesh.position.set(micPos[0], trunk.toUpperTorsoY(micPos[1]), micPos[2]);
    micMesh.rotation.y = 0.56;
    trunk.upperTorsoHost.add(micMesh);
    micGeo.dispose();

    const micLed = makeMesh('radio_status_led', new THREE.SphereGeometry(0.007 * S, 10, 8), matLed, false);
    micLed.position.set(0.008 * S, 0.014 * S, 0.011 * S);
    micMesh.add(micLed);

    const backPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.58, Math.PI, 0.010 * S);
    const backPatchGeo = makeCurvedPatch(0.155 * S, 0.145 * S, 0.012 * S, 1.4, 0.4, { segX: 8, segY: 6, oval: 0.12 });
    const backPatch = markNamedPart(makeMesh('back_taxi_emblem', backPatchGeo, matVest));
    backPatch.position.set(backPos[0], trunk.toUpperTorsoY(backPos[1]), backPos[2]);
    backPatch.rotation.y = Math.PI;
    trunk.upperTorsoHost.add(backPatch);
    backPatchGeo.dispose();
    mountSurfaceDecal('back_taxi_decal', backPatch, decalBackPatch, [0.132 * S, 0.124 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.06 * S, -1.68, 0.028 * S);
    const pouchGeo = makeRoundedBox(0.072 * S, 0.095 * S, 0.115 * S, 0.018 * S, 2, 2.4);
    const farePouch = markNamedPart(makeMesh('hip_fare_satchel', pouchGeo, matLeather));
    farePouch.position.set(pouchPos[0], pouchPos[1] - 0.02 * S, pouchPos[2]);
    farePouch.rotation.z = 0.10;
    trunk.hipsPivot.add(farePouch);
    pouchGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.078 * S, 0.044 * S, 0.118 * S, 0.012 * S, 2, 2.4);
    const pouchFlap = makeMesh('hip_satchel_flap', pouchFlapGeo, matLeather);
    pouchFlap.position.set(-0.006 * S, 0.028 * S, 0);
    farePouch.add(pouchFlap);
    pouchFlapGeo.dispose();

    const pouchClasp = makeMesh('hip_satchel_clasp', makeRoundedBox(0.016 * S, 0.024 * S, 0.026 * S, 0.004 * S, 2, 2.4), matMetal, false);
    pouchClasp.position.set(-0.038 * S, 0.004 * S, 0);
    farePouch.add(pouchClasp);

    const radioPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, 2.22, 0.022 * S);
    const radioGeo = makeRoundedBox(0.064 * S, 0.096 * S, 0.040 * S, 0.010 * S, 2, 2.5);
    const hipRadio = markNamedPart(makeMesh('hip_dispatch_radio', radioGeo, matCap));
    hipRadio.position.set(radioPos[0], radioPos[1], radioPos[2]);
    hipRadio.rotation.y = 0.65;
    trunk.torsoPivot.add(hipRadio);
    radioGeo.dispose();

    const antennaGeo = makeTaperedTube([[0, 0, 0], [0, 0.095 * S, -0.008 * S]], [0.006 * S, 0.003 * S], 6, 8);
    const antenna = makeMesh('radio_antenna', antennaGeo, matCap, false);
    antenna.position.set(0.018 * S, 0.042 * S, 0);
    hipRadio.add(antenna);
    antennaGeo.dispose();

    const radioLed = makeMesh('hip_radio_led', new THREE.SphereGeometry(0.006 * S, 8, 6), matLed, false);
    radioLed.position.set(-0.014 * S, 0.032 * S, -0.019 * S);
    hipRadio.add(radioLed);

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.016 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('driver_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: '#4A3828', pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22
        });

        const blushGeo = makeRoundedBox(0.044 * S, 0.022 * S, 0.012 * S, 0.008 * S, 2, 2.5);
        const blush = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.003 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: 'sculpted_cavity'
    });

    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, {
        hasAhoge: headgearStyle !== 'cabbie_cap',
        underHelmet: headgearStyle === 'cabbie_cap'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'cabbie_cap') {
        const capCfg = {
            style: 'dome_helm',
            crownExpand: 1.09, sideExpand: 1.05, backExpand: 1.05,
            bottomCutRatio: 0.24, frontCutRatio: 0.24, backCutRatio: 0.16,
            wallThick: 0.015 * S
        };
        const capCrownGeo = makeHelmetShell(L.headH, capCfg);
        const capCrown = markNamedPart(makeMesh('cabbie_cap_crown', capCrownGeo, matCap));
        capCrown.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(capCrown);
        capCrownGeo.dispose();

        const bandPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + i * 22.5;
            const pt = evalVinylHeadPoint(L.headH, az, 26, 0.024 * S);
            bandPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.014 * S, 24, 8, { closed: true, profile: 'strap', aspect: 1.6 });
        trunk.headPivot.add(makeMesh('cabbie_cap_band', bandGeo, matVest));
        bandGeo.dispose();

        const visorPts = [
            [-0.145 * S, 0], [-0.135 * S, 0.068 * S], [-0.075 * S, 0.122 * S],
            [0, 0.138 * S], [0.075 * S, 0.122 * S], [0.135 * S, 0.068 * S], [0.145 * S, 0]
        ];
        const visorGeo = makeBeveledExtrude(visorPts, 0.016 * S, 0.005 * S, { axis: 'y', bevelSegments: 2 });
        const visor = markNamedPart(makeMesh('cabbie_cap_visor', visorGeo, matLeather));
        const browPt = evalVinylHeadPoint(L.headH, 0, 22, 0.008 * S);
        visor.position.set(0, L.headH * 0.46 + browPt[1] - 0.006 * S, browPt[2] - 0.022 * S);
        visor.rotation.x = 0.16;
        trunk.headPivot.add(visor);
        visorGeo.dispose();

        const emblemPt = evalVinylHeadPoint(L.headH, 0, 38, 0.028 * S);
        const capEmblemGeo = makeLatheProfile([
            [0, 0], [L.rBadge, 0], [L.rBadge * 0.92, 0.012 * S], [0, 0.014 * S]
        ], 14);
        const capEmblem = makeMesh('cabbie_cap_emblem', capEmblemGeo, matMetal);
        capEmblem.position.set(0, L.headH * 0.46 + emblemPt[1], emblemPt[2]);
        capEmblem.rotation.x = Math.PI * 0.42;
        trunk.headPivot.add(capEmblem);
        capEmblemGeo.dispose();
    } else if (headgearStyle === 'visor_shades') {
        const bridgePt = evalVinylHeadPoint(L.headH, 0, -2, 0.024 * S);
        const bridgeGeo = makeRoundedBox(0.058 * S, 0.014 * S, 0.014 * S, 0.004 * S, 2, 2.4);
        const bridge = markNamedPart(makeMesh('shades_bridge', bridgeGeo, matMetal));
        bridge.position.set(0, L.headH * 0.46 + bridgePt[1] + 0.010 * S, bridgePt[2]);
        trunk.headPivot.add(bridge);
        bridgeGeo.dispose();

        for (const sgn of [-1, 1]) {
            const lensPt = evalVinylHeadPoint(L.headH, sgn * 22, -4, 0.024 * S);
            const rimGeo = makeRoundedBox(0.088 * S, 0.062 * S, 0.016 * S, 0.016 * S, 2, 2.5);
            const rim = makeMesh(`shades_rim_${sgn > 0 ? 'l' : 'r'}`, rimGeo, matMetal);
            rim.position.set(lensPt[0], L.headH * 0.46 + lensPt[1], lensPt[2]);
            rim.rotation.y = sgn * 0.28;
            trunk.headPivot.add(rim);
            rimGeo.dispose();

            const lensGeo = makeRoundedBox(0.074 * S, 0.048 * S, 0.012 * S, 0.012 * S, 2, 2.5);
            const lens = makeMesh(`shades_lens_${sgn > 0 ? 'l' : 'r'}`, lensGeo, matGlass, false);
            lens.position.set(0, 0, 0.004 * S);
            rim.add(lens);
            lensGeo.dispose();

            const earPt = evalVinylHeadPoint(L.headH, sgn * 84, 2, 0.014 * S);
            const templePts = [
                [lensPt[0] + sgn * 0.036 * S, L.headH * 0.46 + lensPt[1] + 0.012 * S, lensPt[2]],
                [earPt[0] + sgn * 0.010 * S, L.headH * 0.46 + earPt[1] + 0.012 * S, earPt[2]],
                [earPt[0] + sgn * 0.006 * S, L.headH * 0.46 + earPt[1] - 0.018 * S, earPt[2] - 0.022 * S]
            ];
            const templeGeo = makeTaperedTube(templePts, 0.006 * S, 8, 6);
            trunk.headPivot.add(makeMesh(`shades_temple_${sgn > 0 ? 'l' : 'r'}`, templeGeo, matMetal, false));
            templeGeo.dispose();
        }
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

        const cuffGeo = makeConformedLimbCuff(arm, {
            yStartFrac: 0.08, yEndFrac: 0.56, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.008 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`shirt_cuff_${side}`, cuffGeo, matShirt));
        cuffGeo.dispose();

        if (side === 'l') {
            const bandGeo = makeConformedLimbCuff(arm, {
                yStartFrac: 0.72, yEndFrac: 0.88, clearance: 0.008 * S, flareTop: 0.002 * S, flareBot: 0.002 * S
            });
            arm.lowerAttachFrame.add(makeMesh('driver_watch_band', bandGeo, matLeather));
            bandGeo.dispose();

            const watchGeo = makeLatheProfile([
                [0, 0], [L.rWatch, 0], [L.rWatch * 0.94, 0.010 * S], [0, 0.011 * S]
            ], 16);
            const watchCase = markNamedPart(makeMesh('driver_wristwatch', watchGeo, matMetal));
            watchCase.position.set(0.044 * S, -L.lowerArmLen * 0.80, 0.006 * S);
            watchCase.rotation.z = -Math.PI * 0.5;
            arm.lowerAttachFrame.add(watchCase);
            watchGeo.dispose();
            mountSurfaceDecal('watch_dial_decal', watchCase, decalWatchDial, [L.rWatch * 1.72, L.rWatch * 1.72], {
                face: '+y', shape: 'circle', surfaceOffset: 0.004, conformToSurface: 'auto'
            });
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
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
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const pantCuffGeo = makeConformedLimbCuff(leg, {
            yStartFrac: 0.14, yEndFrac: 0.58, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.008 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`pants_cuff_${side}`, pantCuffGeo, matPants));
        pantCuffGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHair, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: 1, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.52, 0.04 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addAutoCollider(animGroup, { name: 'col_taxi_driver', type: 'capsule', parentNode: animGroup, layer: 'character' });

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