// Asset: police_officer | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Metro Police Officer (Vinyl Chibi Biped Humanoid · Hybrid Skinned · 4-View Polish)
export const meta = {
    id: 'police_officer',
    name: 'Metro Police Officer',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'police', 'officer', 'city', 'modern', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_navy', options: ['metro_navy', 'traffic_hi_vis', 'tactical_swat'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.02, min: 0.90, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'peaked_cap', options: ['peaked_cap', 'riot_helmet', 'bare_head'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Patrol Officer', values: { colorway: 'metro_navy', accentColor: '', buildWidth: 1.02, pauldronsTier: 1, headgearStyle: 'peaked_cap', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cadet Rookie', values: { colorway: 'metro_navy', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'bare_head', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Riot Unit', values: { colorway: 'tactical_swat', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'riot_helmet', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Shift Patrol', values: { colorway: 'traffic_hi_vis', accentColor: '#00E5FF', buildWidth: 1.02, pauldronsTier: 2, headgearStyle: 'peaked_cap', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tactical Response', values: { colorway: 'tactical_swat', accentColor: '#FF9E2C', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'riot_helmet', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['police_patrol_cruiser', 'police_tactical_baton', 'police_handheld_radio', 'city_police_station'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeCurvedPatch, makeSmoothBlob, makeTaperedTube, bakeConvexEdgeHighlight, makeVinylHead,
        makeHelmetShell, makeHelmetVisor, mountPivotAtLocal, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_navy', 'traffic_hi_vis', 'tactical_swat'], 'metro_navy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.18, 1.02);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const headgearStyle = pick(options.headgearStyle, ['peaked_cap', 'riot_helmet', 'bare_head'], 'peaked_cap');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        metro_navy: {
            shirt: '#264473', trouser: '#1E2C47', vest: '#2A3342', leather: '#2C2A2E',
            metal: '#D4A24C', skin: '#F4C6A8', hair: '#2D2624', hivis: '#D9E84B', beacon: '#00E5FF', eye: '#2F6FD6'
        },
        traffic_hi_vis: {
            shirt: '#2E5B9A', trouser: '#1E2A3D', vest: '#B8D938', leather: '#2B2B30',
            metal: '#E2B44D', skin: '#F2C1A0', hair: '#3B2820', hivis: '#EEF760', beacon: '#00E5FF', eye: '#3B8C5A'
        },
        tactical_swat: {
            shirt: '#2E3540', trouser: '#232830', vest: '#363E4A', leather: '#24262B',
            metal: '#B8C4D0', skin: '#EABEA2', hair: '#262A34', hivis: '#8FA4BC', beacon: '#FF3B6B', eye: '#4F83CC'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.metro_navy;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.345 * S * buildWidth,
        torsoD: 0.24 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.375 * S,
        shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        visorPivotY: 0.56 * 0.42 * S,
        visorPivotZ: 0.02 * S
    });

    const matSkin = makeMat('mat_police_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_police_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.46, metalness: 0.0 });
    const matShirt = makeMat('mat_police_shirt', 'cloth_accent', { color: pal.shirt, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matTrouser = makeMat('mat_police_trouser', 'primary_surface', { color: pal.trouser, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matVest = makeMat('mat_police_vest', 'secondary_trim', { color: pal.vest, roughness: 0.74, metalness: 0.04, microKind: 'carbon_weave' });
    const matLeather = makeMat('mat_police_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matSole = makeMat('mat_police_sole', 'stone_mineral', { color: '#262B33', roughness: 0.90, metalness: 0.02, microKind: 'rubber' });
    const matMetal = makeMat('mat_police_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.30 });
    const matSteel = makeMat('mat_police_steel', 'metal_hardware', { color: '#B8C4D0', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matHair = makeMat('mat_police_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matVisor = makeMat('mat_police_visor', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.46, depthWrite: false });
    const matHiVis = makeMat('mat_police_hivis', 'emissive_core', {
        color: pal.hivis, roughness: 0.36, metalness: 0.08,
        emissive: pal.hivis, emissiveIntensity: nightMode ? 0.75 : 0.06,
        dayEmissive: pal.hivis, dayEmissiveIntensity: 0.06,
        nightEmissive: pal.hivis, nightEmissiveIntensity: 0.75
    });
    const matBeacon = makeMat('mat_police_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.12,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_police_badge_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOut = w * 0.44;
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = w * 0.05;
        ctx.strokeStyle = '#FFF6E5';
        ctx.stroke();
        ctx.fillStyle = '#1E2C47';
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.72, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#F2C96B';
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const rad = i % 2 === 0 ? rOut * 0.56 : rOut * 0.25;
            const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
            const px = cx + Math.cos(a) * rad;
            const py = cy + Math.sin(a) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.24, metalness: 0.45 });

    const matBackDecal = makeCanvasDecal('mat_police_back_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#182233';
        ctx.fillRect(8, 12, w - 16, h - 24);
        ctx.strokeStyle = '#D9E84B';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 18, w - 28, h - 36);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 96px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('POLICE', w * 0.5, h * 0.52, w - 56);
    }, { width: 512, height: 256, roughness: 0.46, metalness: 0.04, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_navy;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_police_shirt) matByName.mat_police_shirt.color.set(p.shirt);
        if (matByName.mat_police_trouser) matByName.mat_police_trouser.color.set(p.trouser);
        if (matByName.mat_police_vest) matByName.mat_police_vest.color.set(p.vest);
        if (matByName.mat_police_leather) matByName.mat_police_leather.color.set(p.leather);
        if (matByName.mat_police_metal) matByName.mat_police_metal.color.set(p.metal);
        if (matByName.mat_police_hivis) {
            matByName.mat_police_hivis.color.set(p.hivis);
            setDayEmissive(matByName.mat_police_hivis, p.hivis, 0.06);
            setNightEmissive(matByName.mat_police_hivis, p.hivis, 0.75);
        }
        if (matByName.mat_police_beacon) {
            matByName.mat_police_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_police_beacon, bHex, 0.22);
            setNightEmissive(matByName.mat_police_beacon, bHex, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.205 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matTrouser);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('officer_torso', torsoSpec.makeTorsoGeo(), matTrouser));
    trunk.torsoPivot.add(torsoMesh);

    const shirtGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.96, {
        clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.014 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('uniform_shirt', shirtGeo, matShirt)));
    shirtGeo.dispose();

    const vestGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.34, L.torsoH * 0.92, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    });
    const vestMesh = markNamedPart(makeMesh('tactical_vest', vestGeo, matVest));
    vestMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(vestMesh);
    vestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('duty_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.082 * S, 0.022 * S], [0.076 * S, 0.052 * S], [0.062 * S, 0.056 * S], [0, 0.056 * S]
    ], 16, [1.08, 1.0, 1.02]);
    const collarMesh = makeMesh('shirt_collar', collarGeo, matShirt);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.016 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const tieAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0, 0.004 * S);
    const tieGeo = makeRoundedBox(0.036 * S, 0.11 * S, 0.014 * S, 0.005 * S, 2, 2.3, 0.72);
    const tieMesh = makeMesh('uniform_necktie', tieGeo, matLeather);
    tieMesh.position.set(0, trunk.toUpperTorsoY(tieAnchor[1] - 0.045 * S), tieAnchor[2] + 0.005 * S);
    trunk.upperTorsoHost.add(tieMesh);
    tieGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.62, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.15, 0.012 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.010 * S, strapWidth: 0.028 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    const samBrowne = markNamedPart(makeMesh('sam_browne_strap', strapGeo, matLeather));
    trunk.torsoPivot.add(samBrowne);
    strapGeo.dispose();

    const badgePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0.44, 0.006 * S);
    const badgePts = [
        [0, -0.028 * S], [0.024 * S, -0.012 * S], [0.026 * S, 0.018 * S],
        [0, 0.028 * S], [-0.026 * S, 0.018 * S], [-0.024 * S, -0.012 * S]
    ];
    const badgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(badgePts, 0.014 * S, 0.004 * S, { bevelSegments: 2 }), 0.14);
    const badgeMesh = markNamedPart(makeMesh('police_chest_badge', badgeGeo, matMetal));
    badgeMesh.position.set(badgePos[0], trunk.toUpperTorsoY(badgePos[1]), badgePos[2]);
    badgeMesh.rotation.set(0, 0.36, 0);
    trunk.upperTorsoHost.add(badgeMesh);
    badgeGeo.dispose();
    mountSurfaceDecal('chest_badge_emblem', badgeMesh, matBadgeDecal, [0.040 * S, 0.040 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    const camPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.70, -0.40, 0.009 * S);
    const camGeo = makeRoundedBox(0.044 * S, 0.062 * S, 0.024 * S, 0.006 * S, 2, 2.4);
    const bodycam = markNamedPart(makeMesh('tactical_bodycam', camGeo, matLeather));
    bodycam.position.set(camPos[0], trunk.toUpperTorsoY(camPos[1]), camPos[2]);
    bodycam.rotation.set(0, -0.34, 0);
    trunk.upperTorsoHost.add(bodycam);
    camGeo.dispose();

    const camLens = makeMesh('bodycam_lens', new THREE.CylinderGeometry(0.011 * S, 0.012 * S, 0.010 * S, 10), matSteel, false);
    camLens.rotation.x = Math.PI * 0.5;
    camLens.position.set(0, 0.010 * S, 0.012 * S);
    bodycam.add(camLens);

    const camLed = makeMesh('bodycam_led', makeSmoothBlob(0.006 * S, { wSeg: 8, hSeg: 6 }), matBeacon, false);
    camLed.position.set(0.011 * S, -0.014 * S, 0.012 * S);
    bodycam.add(camLed);

    const micPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.86, 0.82, 0.014 * S);
    const micGeo = makeRoundedBox(0.036 * S, 0.056 * S, 0.026 * S, 0.006 * S, 2, 2.4);
    const shoulderMic = markNamedPart(makeMesh('shoulder_radio_mic', micGeo, matLeather));
    shoulderMic.position.set(micPos[0], trunk.toUpperTorsoY(micPos[1]), micPos[2]);
    shoulderMic.rotation.set(-0.18, 0.62, 0.14);
    trunk.upperTorsoHost.add(shoulderMic);
    micGeo.dispose();

    const beaconLed = makeMesh('shoulder_beacon_led', makeRoundedBox(0.024 * S, 0.012 * S, 0.012 * S, 0.004 * S, 2, 2.3), matBeacon, false);
    beaconLed.position.set(0, 0.024 * S, 0.008 * S);
    shoulderMic.add(beaconLed);

    const hiVisFrontPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.44, 0, 0.008 * S);
    const hiVisFrontGeo = makeRoundedBox(L.torsoW * 0.62, 0.024 * S, 0.014 * S, 0.004 * S, 2, 2.3);
    const hiVisFront = makeMesh('chest_hivis_strip', hiVisFrontGeo, matHiVis, false);
    hiVisFront.position.set(0, trunk.toUpperTorsoY(hiVisFrontPos[1]), hiVisFrontPos[2] - 0.002 * S);
    trunk.upperTorsoHost.add(hiVisFront);
    hiVisFrontGeo.dispose();

    const backBarPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.44, Math.PI, 0.008 * S);
    const backBarGeo = makeRoundedBox(L.torsoW * 0.66, 0.024 * S, 0.014 * S, 0.004 * S, 2, 2.3);
    const backBar = makeMesh('back_hivis_strip', backBarGeo, matHiVis, false);
    backBar.position.set(0, trunk.toUpperTorsoY(backBarPos[1]), backBarPos[2] + 0.002 * S);
    trunk.upperTorsoHost.add(backBar);
    backBarGeo.dispose();

    mountSurfaceDecal('police_back_patch', vestMesh, matBackDecal, [0.185 * S, 0.082 * S], {
        face: '-z', surfaceOffset: 0.0048, conformToSurface: 'auto', offsetUV: [0, 0.032 * S]
    });

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.005 * S);
    const buckleGeo = makeRoundedBox(0.058 * S, 0.050 * S, 0.022 * S, 0.007 * S, 2, 2.5);
    const beltBuckle = markNamedPart(makeMesh('duty_belt_buckle', buckleGeo, matMetal));
    beltBuckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(beltBuckle);
    buckleGeo.dispose();

    const holsterPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -Math.PI * 0.48, 0.014 * S);
    const holsterGeo = makeRoundedBox(0.052 * S, 0.115 * S, 0.072 * S, 0.014 * S, 2, 2.4, 0.78);
    const holsterMesh = markNamedPart(makeMesh('hip_holster', holsterGeo, matLeather));
    holsterMesh.position.set(holsterPos[0], holsterPos[1] - 0.025 * S, holsterPos[2]);
    holsterMesh.rotation.set(0.10, -0.08, 0.08);
    trunk.torsoPivot.add(holsterMesh);
    holsterGeo.dispose();

    for (let i = 0; i < 2; i++) {
        const pAng = Math.PI * (0.38 + i * 0.16);
        const pPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, pAng, 0.014 * S);
        const pGeo = makeRoundedBox(0.044 * S, 0.074 * S, 0.036 * S, 0.009 * S, 2, 2.4);
        const pouch = makeMesh(`belt_pouch_${i + 1}`, pGeo, matLeather);
        pouch.position.set(pPos[0], pPos[1], pPos[2]);
        pouch.rotation.set(0, pAng, 0);
        trunk.torsoPivot.add(pouch);
        pGeo.dispose();
        const snap = makeMesh(`belt_pouch_snap_${i + 1}`, new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.008 * S, 8), matMetal, false);
        snap.rotation.x = Math.PI * 0.5;
        snap.position.set(0, 0.008 * S, 0.018 * S);
        pouch.add(snap);
    }

    const cuffPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, Math.PI * 0.78, 0.016 * S);
    const cuffCaseGeo = makeRoundedBox(0.068 * S, 0.072 * S, 0.030 * S, 0.010 * S, 2, 2.4);
    const cuffCase = markNamedPart(makeMesh('handcuff_case', cuffCaseGeo, matLeather));
    cuffCase.position.set(cuffPos[0], cuffPos[1], cuffPos[2]);
    cuffCase.rotation.set(0, Math.PI * 0.78, 0);
    trunk.torsoPivot.add(cuffCase);
    cuffCaseGeo.dispose();

    const rCuff = 0.021 * S;
    for (const sgn of [-1, 1]) {
        const ringGeo = new THREE.TorusGeometry(rCuff, 0.0055 * S, 8, 16);
        const ring = makeMesh(`handcuff_ring_${sgn > 0 ? 'l' : 'r'}`, ringGeo, matSteel);
        ring.position.set(sgn * 0.020 * S, -0.042 * S, 0.006 * S);
        ring.rotation.set(0.18, sgn * 0.22, 0);
        cuffCase.add(ring);
        ringGeo.dispose();
    }

    const radioPos = torsoSpec.evalOuterSurfaceAt(0.105 * S, -Math.PI * 0.76, 0.018 * S);
    const radioGeo = makeRoundedBox(0.046 * S, 0.092 * S, 0.032 * S, 0.008 * S, 2, 2.4);
    const beltRadio = markNamedPart(makeMesh('belt_police_radio', radioGeo, matLeather));
    beltRadio.position.set(radioPos[0], radioPos[1] + 0.010 * S, radioPos[2]);
    beltRadio.rotation.set(0, -Math.PI * 0.76, 0);
    trunk.torsoPivot.add(beltRadio);
    radioGeo.dispose();

    const antGeo = makeTaperedTube([[0.012 * S, 0.040 * S, 0], [0.015 * S, 0.145 * S, -0.008 * S]], [0.0055 * S, 0.003 * S], 6, 8);
    beltRadio.add(makeMesh('radio_antenna', antGeo, matSteel));
    antGeo.dispose();

    const radioLed = makeMesh('radio_status_led', makeSmoothBlob(0.0055 * S, { wSeg: 8, hSeg: 6 }), matBeacon, false);
    radioLed.position.set(-0.010 * S, 0.036 * S, 0.015 * S);
    beltRadio.add(radioLed);

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('officer_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pal.eye, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
        const blushGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.40 });
        const blush = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.004 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle === 'none' ? 'chiseled_bridge' : 'chiseled_bridge',
        mouthStyle: 'stoic_line'
    });

    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, {
        hasAhoge: headgearStyle === 'bare_head',
        underHelmet: headgearStyle !== 'bare_head'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'peaked_cap') {
        const capGroup = markNamedPart(makeOffsetGroup(trunk.headPivot, 'police_peaked_cap', {
            rot: [-0.05, 0, 0.035],
            pos: [0, L.headH * 0.79, 0.012 * S]
        }));
        const capBandGeo = makeLatheProfile([
            [0, 0], [0.215 * S, 0], [0.222 * S, 0.018 * S], [0.216 * S, 0.058 * S], [0, 0.058 * S]
        ], 20, [1.02, 1.0, 1.06]);
        capGroup.add(makeMesh('cap_band', capBandGeo, matLeather));
        capBandGeo.dispose();

        const capCrownGeo = makeLatheProfile([
            [0, 0.048 * S], [0.214 * S, 0.048 * S], [0.248 * S, 0.118 * S], [0.242 * S, 0.152 * S],
            [0.180 * S, 0.170 * S], [0, 0.174 * S]
        ], 20, [1.05, 1.0, 1.12]);
        capGroup.add(makeMesh('cap_crown', capCrownGeo, matShirt));
        capCrownGeo.dispose();

        const brimGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.32 * S, 0.145 * S, 0.018 * S, 2.2, 0.65, { oval: 0.78 }), 0.12);
        const brim = makeMesh('cap_visor_brim', brimGeo, matLeather);
        brim.rotation.set(Math.PI * 0.44, 0, 0);
        brim.position.set(0, 0.016 * S, 0.235 * S);
        capGroup.add(brim);
        brimGeo.dispose();

        const braidPts = [];
        for (let i = 0; i <= 10; i++) {
            const ang = -Math.PI * 0.44 + (i / 10) * Math.PI * 0.88;
            braidPts.push([Math.sin(ang) * 0.225 * S, 0.026 * S, Math.cos(ang) * 0.238 * S]);
        }
        const braidGeo = makeTaperedTube(braidPts, 0.0085 * S, 14, 8);
        capGroup.add(makeMesh('cap_gold_braid', braidGeo, matMetal));
        braidGeo.dispose();

        const capShieldGeo = makeBeveledExtrude([
            [0, -0.032 * S], [0.026 * S, -0.014 * S], [0.028 * S, 0.020 * S],
            [0, 0.034 * S], [-0.028 * S, 0.020 * S], [-0.026 * S, -0.014 * S]
        ], 0.014 * S, 0.004 * S, { bevelSegments: 2 });
        const capShield = makeMesh('cap_front_emblem', capShieldGeo, matMetal);
        capShield.position.set(0, 0.105 * S, 0.252 * S);
        capShield.rotation.x = -0.18;
        capGroup.add(capShield);
        capShieldGeo.dispose();
        mountSurfaceDecal('cap_emblem_decal', capShield, matBadgeDecal, [0.044 * S, 0.044 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });
    } else if (headgearStyle === 'riot_helmet') {
        const helmCfg = {
            style: 'combat_helm',
            expand: 1.13,
            crownExpand: 1.16,
            wallThick: 0.022 * S,
            faceOpenHalfWDeg: 56,
            faceTopElevDeg: 32,
            faceBotElevDeg: -34,
            chinGuard: false,
            crownRidge: 0.014 * S
        };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('police_riot_helmet', helmGeo, matVest));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [0, L.visorPivotY, L.visorPivotZ], {
            role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-75, 0] }
        });
        const visorGeo = makeHelmetVisor(L.headH, {
            ...helmCfg,
            visorStyle: 'riot_shield',
            visorThick: 0.010 * S,
            pivotOrigin: [0, L.visorPivotY - L.headH * 0.46, L.visorPivotZ]
        });
        const visorMesh = markNamedPart(makeMesh('riot_visor_shield', visorGeo, matVisor, false));
        visorPivot.add(visorMesh);
        visorGeo.dispose();

        for (const sgn of [-1, 1]) {
            const knob = makeMesh(`visor_hinge_knob_${sgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.016 * S, 10), matSteel);
            knob.rotation.z = Math.PI * 0.5;
            knob.position.set(sgn * (L.headRx * 1.16), 0, 0);
            visorPivot.add(knob);
        }

        const rearBar = makeMesh('helmet_rear_beacon', makeRoundedBox(0.088 * S, 0.020 * S, 0.022 * S, 0.006 * S, 2, 2.3), matBeacon, false);
        rearBar.position.set(0, L.headH * 0.52, -L.headRz * 1.14);
        trunk.headPivot.add(rearBar);
    } else {
        const earPiece = makeMesh('comms_earpiece_l', makeRoundedBox(0.018 * S, 0.042 * S, 0.026 * S, 0.006 * S, 2, 2.4), matLeather);
        earPiece.position.set(L.headRx * 1.02, L.headH * 0.44, -0.01 * S);
        trunk.headPivot.add(earPiece);
        const earLed = makeMesh('comms_earpiece_led', makeSmoothBlob(0.005 * S, { wSeg: 8, hSeg: 6 }), matBeacon, false);
        earLed.position.set(0.010 * S, 0.008 * S, 0.004 * S);
        earPiece.add(earLed);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matShirt, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.62, yEndFrac: 0.90,
            clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.010 * S
        });
        arm.upperAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, sleeveCuffGeo, matTrouser));
        sleeveCuffGeo.dispose();

        if (pauldronsTier >= 2) {
            const bracerGeo = makeConformedLimbCuff(arm, {
                segment: 'lower', yStartFrac: 0.25, yEndFrac: 0.85,
                clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
            });
            arm.lowerAttachFrame.add(makeMesh(`tactical_bracer_${side}`, bracerGeo, matVest));
            bracerGeo.dispose();
        } else if (side === 'l') {
            const watchGeo = makeConformedLimbCuff(arm, {
                segment: 'lower', yStartFrac: 0.72, yEndFrac: 0.88,
                clearance: 0.012 * S, flareTop: 0.005 * S, flareBot: 0.005 * S
            });
            arm.lowerAttachFrame.add(makeMesh('officer_wrist_watch', watchGeo, matLeather));
            watchGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const handMat = pauldronsTier >= 2 ? matLeather : matSkin;
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, handMat, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const epGeo = makeRoundedBox(0.082 * S, 0.018 * S, 0.044 * S, 0.006 * S, 2, 2.3);
            const ep = makeMesh(`shoulder_epaulet_${side}`, epGeo, matTrouser);
            ep.position.set(sgn * (L.shoulderHalfW - 0.042 * S), trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
            ep.rotation.z = -sgn * 0.14;
            trunk.upperTorsoHost.add(ep);
            epGeo.dispose();
            const epBtn = makeMesh(`epaulet_btn_${side}`, new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.008 * S, 8), matMetal, false);
            epBtn.position.set(-sgn * 0.022 * S, 0.010 * S, 0);
            ep.add(epBtn);
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.125 * S * (0.88 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.74 }), 0.12);
            const pMesh = makeMesh(`tactical_pauldron_${side}`, pGeo, matVest);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier === 3) {
                const rimGeo = makeRoundedBox(pW * 0.84, 0.024 * S, 0.11 * S, 0.007 * S, 2, 2.3);
                const rim = makeMesh(`riot_pauldron_guard_${side}`, rimGeo, matSteel);
                rim.position.set(sgn * (pW * 0.42), 0.040 * S, 0);
                rim.rotation.z = -sgn * 0.42;
                pPivot.add(rim);
                rimGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matTrouser, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        if (pauldronsTier >= 2) {
            const padGeo = makeRoundedBox(0.066 * S, 0.072 * S, 0.032 * S, 0.012 * S, 2, 2.4);
            const kneePad = makeMesh(`knee_pad_${side}`, padGeo, matVest);
            kneePad.position.set(0, -0.022 * S, 0.050 * S);
            leg.lowerAttachFrame.add(kneePad);
            padGeo.dispose();
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSole, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_holster_r', trunk.hipsPivot, [-L.hipSpreadX - 0.08 * S, 0.04 * S, 0.01 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['weapon_ranged', 'tool']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.hipSpreadX + 0.08 * S, 0.04 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tool']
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