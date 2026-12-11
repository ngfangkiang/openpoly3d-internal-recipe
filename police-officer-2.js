// Asset: police_officer | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Metro Patrol Police Officer (vinyl_chibi biped_humanoid, 3 headgear modes, duty belt & tactical vest)
export const meta = {
    id: 'police_officer',
    name: 'Metro Patrol Police Officer',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'police', 'officer', 'emergency', 'city', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_navy', options: ['metro_navy', 'traffic_hivis', 'tactical_swat'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.20, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'patrol_cap', options: ['patrol_cap', 'riot_helmet', 'aviator_shades'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Metro Patrol', values: { colorway: 'metro_navy', accentColor: '', buildWidth: 1.04, pauldronsTier: 1, headgearStyle: 'patrol_cap', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Traffic Officer', values: { colorway: 'traffic_hivis', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'aviator_shades', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'SWAT Heavy', values: { colorway: 'tactical_swat', accentColor: '', buildWidth: 1.20, pauldronsTier: 3, headgearStyle: 'riot_helmet', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night Watch', values: { colorway: 'metro_navy', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'patrol_cap', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Riot Response', values: { colorway: 'traffic_hivis', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 2, headgearStyle: 'riot_helmet', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['police_patrol_cruiser', 'police_k9_shepherd', 'police_barricade_barrier', 'police_precinct_booth'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_navy', 'traffic_hivis', 'tactical_swat'], 'metro_navy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.20, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const headgearStyle = pick(options.headgearStyle, ['patrol_cap', 'riot_helmet', 'aviator_shades'], 'patrol_cap');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        metro_navy: { uniform: '#243652', vest: '#1C2433', leather: '#2C2725', badge: '#D4A24C', skin: '#F4C6A8', hair: '#2A2D36', beacon: '#00E5FF', patchBg: '#1B2840', patchInk: '#EEF5FB' },
        traffic_hivis: { uniform: '#283B57', vest: '#D2E639', leather: '#2F2A27', badge: '#E0B254', skin: '#F2C1A0', hair: '#3B2820', beacon: '#FF9E2C', patchBg: '#23324A', patchInk: '#E8F74F' },
        tactical_swat: { uniform: '#2A303B', vest: '#1D222B', leather: '#24262B', badge: '#B8C4D0', skin: '#EBC0A2', hair: '#252830', beacon: '#FF3B6B', patchBg: '#161A22', patchInk: '#D6E0EB' }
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
        soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_officer_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_officer_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matUniform = makeMat('mat_officer_uniform', 'primary_surface', { color: pal.uniform, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matVest = makeMat('mat_officer_vest', 'cloth_accent', { color: pal.vest, roughness: 0.74, metalness: 0.03, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_officer_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.05, microKind: 'leather' });
    const matSole = makeMat('mat_officer_sole', 'stone_mineral', { color: '#2B3038', roughness: 0.90, metalness: 0.02, microKind: 'rubber' });
    const matMetal = makeMat('mat_officer_metal', 'metal_hardware', { color: pal.badge, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matSteel = makeMat('mat_officer_steel', 'metal_hardware', { color: '#9BA6B4', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matHair = makeMat('mat_officer_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGlass = makeMat('mat_officer_glass', 'glass_clear', { color: '#70C4EE', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.58, depthWrite: false });
    const matBeacon = makeMat('mat_officer_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.10,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.22, nightEmissive: beaconHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalBackPatch = makeCanvasDecal('decal_police_back', (ctx, w, h) => {
        ctx.fillStyle = pal.patchBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.patchInk;
        ctx.lineWidth = Math.max(4, w * 0.024);
        ctx.strokeRect(w * 0.05, h * 0.10, w * 0.90, h * 0.80);
        ctx.fillStyle = pal.patchInk;
        ctx.font = `900 ${Math.round(h * 0.46)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('POLICE', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 256, height: 128, roughness: 0.62, metalness: 0.05, transparent: false });

    const decalBadge = makeCanvasDecal('decal_police_badge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = pal.badge;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#6E4F1D';
        ctx.lineWidth = w * 0.05;
        ctx.stroke();
        ctx.fillStyle = '#243652';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.32, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const r = i % 2 === 0 ? w * 0.22 : w * 0.10;
            const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
            const px = cx + Math.cos(a) * r;
            const py = cy + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.26, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_navy;
        const b = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_officer_uniform) matByName.mat_officer_uniform.color.set(p.uniform);
        if (matByName.mat_officer_vest) matByName.mat_officer_vest.color.set(p.vest);
        if (matByName.mat_officer_leather) matByName.mat_officer_leather.color.set(p.leather);
        if (matByName.mat_officer_metal) matByName.mat_officer_metal.color.set(p.badge);
        if (matByName.mat_officer_beacon) {
            matByName.mat_officer_beacon.color.set(b);
            setDayEmissive(matByName.mat_officer_beacon, b, 0.22);
            setNightEmissive(matByName.mat_officer_beacon, b, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matUniform);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('officer_torso', torsoSpec.makeTorsoGeo(), matUniform));
    trunk.torsoPivot.add(torsoMesh);

    const shirtGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, { clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('patrol_shirt', shirtGeo, matUniform)));
    shirtGeo.dispose();

    const vestGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.34, L.torsoH * 0.90, { isArmorPlate: true, clearance: 0.010 * S, thickness: 0.018 * S });
    const vestMesh = markNamedPart(makeMesh('tactical_vest', vestGeo, matVest));
    vestMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(vestMesh);
    vestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, 0.12 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('duty_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [0.066 * S, 0], [0.076 * S, 0.018 * S], [0.072 * S, 0.044 * S], [0.058 * S, 0.044 * S], [0, 0.044 * S]
    ], 16);
    const collarMesh = makeMesh('shirt_collar', collarGeo, matUniform);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const tiePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.78, 0, 0.006 * S);
    const tieMesh = makeMesh('uniform_tie', makeRoundedBox(0.036 * S, 0.13 * S, 0.014 * S, 0.005 * S, 2, 2.4, 0.72), matLeather);
    tieMesh.position.set(tiePos[0], trunk.toUpperTorsoY(tiePos[1] - 0.03 * S), tiePos[2]);
    trunk.upperTorsoHost.add(tieMesh);

    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [-L.shoulderHalfW * 0.62, L.torsoH * 0.88, 0.02 * S],
        [L.torsoW * 0.44, 0.10 * S, 0.02 * S],
        { mode: 'cross_chest', clearance: 0.018 * S, strapWidth: 0.032 * S, strapThick: 0.010 * S, inBackMountSpace: false }
    );
    const chestStrap = makeMesh('sam_browne_strap', strapGeo, matLeather);
    chestStrap.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestStrap);
    strapGeo.dispose();

    const badgePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.70, 0.42, 0.006 * S);
    const badgeBack = makeMesh('chest_badge_plate', makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.036 * S, 0.008 * S], [0.032 * S, 0.014 * S], [0, 0.014 * S]
    ], 16), matMetal);
    badgeBack.rotation.set(Math.PI * 0.5, 0, 0);
    badgeBack.position.set(badgePos[0], trunk.toUpperTorsoY(badgePos[1]), badgePos[2]);
    trunk.upperTorsoHost.add(badgeBack);
    mountSurfaceDecal('chest_badge_emblem', badgeBack, decalBadge, [0.056 * S, 0.056 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.004 });

    const camPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, -0.44, 0.010 * S);
    const bodyCam = markNamedPart(makeMesh('chest_bodycam', makeRoundedBox(0.052 * S, 0.070 * S, 0.026 * S, 0.008 * S, 2, 2.4), matLeather));
    bodyCam.position.set(camPos[0], trunk.toUpperTorsoY(camPos[1]), camPos[2]);
    bodyCam.rotation.y = -0.36;
    trunk.upperTorsoHost.add(bodyCam);

    const camLens = makeMesh('bodycam_lens', new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.012 * S, 10), matGlass, false);
    camLens.rotation.x = Math.PI * 0.5;
    camLens.position.set(0, 0.012 * S, 0.013 * S);
    bodyCam.add(camLens);

    const camLed = makeMesh('bodycam_led', makeRoundedBox(0.012 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.2), matBeacon, false);
    camLed.position.set(0.012 * S, -0.016 * S, 0.013 * S);
    bodyCam.add(camLed);

    const micPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.82, -0.68, 0.012 * S);
    const shoulderMic = makeMesh('shoulder_radio_mic', makeRoundedBox(0.036 * S, 0.054 * S, 0.022 * S, 0.006 * S, 2, 2.3), matLeather);
    shoulderMic.position.set(micPos[0], trunk.toUpperTorsoY(micPos[1]), micPos[2]);
    shoulderMic.rotation.y = -0.58;
    trunk.upperTorsoHost.add(shoulderMic);

    const backPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, Math.PI, 0.008 * S);
    const backPlate = markNamedPart(makeMesh('vest_back_carrier', makeRoundedBox(L.torsoW * 0.72, 0.15 * S, 0.026 * S, 0.008 * S, 2, 2.3), matVest));
    backPlate.position.set(backPos[0], trunk.toUpperTorsoY(backPos[1]), backPos[2] - 0.006 * S);
    trunk.upperTorsoHost.add(backPlate);
    mountSurfaceDecal('police_back_patch', backPlate, decalBackPatch, [L.torsoW * 0.56, 0.072 * S], { face: '-z', surfaceOffset: 0.0045 });

    const radioBackPos = torsoSpec.evalOuterSurfaceAt(0.10 * S, Math.PI - 0.52, 0.014 * S);
    const beltRadio = markNamedPart(makeMesh('belt_radio_pack', makeRoundedBox(0.054 * S, 0.092 * S, 0.036 * S, 0.008 * S, 2, 2.3), matLeather));
    beltRadio.position.set(radioBackPos[0], radioBackPos[1], radioBackPos[2]);
    beltRadio.rotation.y = -0.45;
    trunk.torsoPivot.add(beltRadio);

    const antennaGeo = makeTaperedTube([[0, 0.042 * S, 0], [0.006 * S, 0.13 * S, -0.008 * S], [0.010 * S, 0.21 * S, -0.014 * S]], [0.006 * S, 0.004 * S, 0.0025 * S], 8, 6);
    beltRadio.add(makeMesh('radio_antenna', antennaGeo, matSteel, false));
    antennaGeo.dispose();

    const radioLed = makeMesh('radio_status_led', makeRoundedBox(0.014 * S, 0.010 * S, 0.010 * S, 0.002 * S, 1, 2.0), matBeacon, false);
    radioLed.position.set(-0.012 * S, 0.038 * S, -0.016 * S);
    beltRadio.add(radioLed);

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.08 * S, 0, 0.004 * S);
    const beltBuckle = makeMesh('duty_belt_buckle', makeRoundedBox(0.058 * S, 0.048 * S, 0.022 * S, 0.007 * S, 2, 2.5), matMetal, false);
    beltBuckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(beltBuckle);

    const holsterPos = torsoSpec.evalOuterSurfaceAt(0.06 * S, -Math.PI * 0.52, 0.016 * S);
    const hipHolster = markNamedPart(makeMesh('hip_holster_mesh', makeRoundedBox(0.044 * S, 0.12 * S, 0.072 * S, 0.010 * S, 2, 2.4, 0.84), matLeather));
    hipHolster.position.set(holsterPos[0] - 0.008 * S, holsterPos[1] - 0.03 * S, holsterPos[2]);
    trunk.torsoPivot.add(hipHolster);

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.48, 0.014 * S);
    const magPouch = makeMesh('belt_mag_pouch', makeRoundedBox(0.042 * S, 0.084 * S, 0.082 * S, 0.009 * S, 2, 2.3), matLeather);
    magPouch.position.set(pouchPos[0] + 0.006 * S, pouchPos[1], pouchPos[2]);
    trunk.torsoPivot.add(magPouch);

    const cuffPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI + 0.46, 0.014 * S);
    const cuffCase = makeMesh('handcuff_case', makeRoundedBox(0.068 * S, 0.072 * S, 0.036 * S, 0.010 * S, 2, 2.4), matLeather);
    cuffCase.position.set(cuffPos[0], cuffPos[1], cuffPos[2]);
    cuffCase.rotation.y = 0.42;
    trunk.torsoPivot.add(cuffCase);

    const cuffRing = makeMesh('handcuff_ring', new THREE.TorusGeometry(0.020 * S, 0.005 * S, 6, 12), matSteel, false);
    cuffRing.position.set(0, -0.022 * S, -0.018 * S);
    cuffCase.add(cuffRing);

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('officer_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: '#2B4C7E', pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blush = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.044 * L.headH, 8, 6), matBlush, false);
        blush.scale.set(1.3, 0.65, 0.35);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.004 * S });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
    });

    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, {
        underHelmet: headgearStyle !== 'aviator_shades',
        hasAhoge: headgearStyle === 'aviator_shades'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'patrol_cap') {
        const capGroup = new THREE.Group();
        capGroup.name = 'patrol_cap_group';
        capGroup.position.set(0, L.headH * 0.84, 0.012 * S);
        capGroup.rotation.set(-0.08, 0, -0.05);
        trunk.headPivot.add(capGroup);

        const capBandGeo = makeLatheProfile([
            [0, -0.02 * S], [L.headRx * 0.94, -0.02 * S], [L.headRx * 0.98, 0.036 * S], [L.headRx * 1.16, 0.095 * S],
            [L.headRx * 1.08, 0.132 * S], [L.headRx * 0.60, 0.145 * S], [0, 0.148 * S]
        ], 18, [1.0, 1.0, 1.04]);
        capGroup.add(markNamedPart(makeMesh('patrol_cap_crown', capBandGeo, matUniform)));
        capBandGeo.dispose();

        const capTrimGeo = makeLatheProfile([
            [0, 0], [L.headRx * 0.99, 0], [L.headRx * 1.01, 0.028 * S], [L.headRx * 0.97, 0.032 * S], [0, 0.032 * S]
        ], 18, [1.0, 1.0, 1.04]);
        capGroup.add(makeMesh('patrol_cap_band', capTrimGeo, matLeather));
        capTrimGeo.dispose();

        const brimGeo = makeRoundedBox(L.headRx * 1.62, 0.022 * S, 0.15 * S, 0.009 * S, 2, 2.6);
        const capBrim = makeMesh('patrol_cap_brim', brimGeo, matLeather);
        capBrim.position.set(0, 0.008 * S, L.headRz * 0.86);
        capBrim.rotation.x = 0.18;
        capGroup.add(capBrim);
        brimGeo.dispose();

        const capBadge = makeMesh('patrol_cap_badge', makeRoundedBox(0.044 * S, 0.052 * S, 0.016 * S, 0.006 * S, 2, 2.5), matMetal, false);
        capBadge.position.set(0, 0.068 * S, L.headRz * 1.06);
        capBadge.rotation.x = -0.18;
        capGroup.add(capBadge);
    } else if (headgearStyle === 'riot_helmet') {
        const helmCfg = {
            style: 'combat_helm',
            expand: 1.07,
            crownExpand: 1.09,
            faceOpenHalfWDeg: 58,
            faceTopElevDeg: 28,
            faceBotElevDeg: -38,
            chinGuard: false
        };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('riot_helmet_shell', helmGeo, matVest));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [0, L.headH * 0.46 + 0.04 * S, 0], {
            role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 0] }
        });
        const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', { rot: [-0.14, 0, 0] });
        const visorGeo = makeHelmetVisor(L.headH, {
            ...helmCfg,
            visorStyle: 'riot_shield',
            pivotOrigin: [0, 0.04 * S, 0]
        });
        visorOffset.add(markNamedPart(makeMesh('riot_visor_shield', visorGeo, matGlass, false)));
        visorGeo.dispose();

        const railPos = evalVinylHeadPoint(L.headH, -88, 12, 0.028 * S);
        const helmBeacon = makeMesh('helmet_side_beacon', makeRoundedBox(0.026 * S, 0.044 * S, 0.062 * S, 0.007 * S, 2, 2.3), matLeather);
        helmBeacon.position.set(railPos[0], L.headH * 0.46 + railPos[1], railPos[2]);
        trunk.headPivot.add(helmBeacon);

        const helmLed = makeMesh('helmet_beacon_led', makeRoundedBox(0.016 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.2), matBeacon, false);
        helmLed.position.set(-0.012 * S, 0.004 * S, 0.022 * S);
        helmBeacon.add(helmLed);
    } else {
        const bridgePt = evalVinylHeadPoint(L.headH, 0, 2, 0.024 * S);
        const bridge = makeMesh('shades_bridge', makeRoundedBox(0.056 * S, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.2), matMetal, false);
        bridge.position.set(bridgePt[0], L.headH * 0.46 + bridgePt[1], bridgePt[2]);
        trunk.headPivot.add(bridge);

        for (const sgn of [-1, 1]) {
            const lensPt = evalVinylHeadPoint(L.headH, sgn * 22, -2, 0.026 * S);
            const frame = makeMesh(`shades_frame_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.092 * S, 0.068 * S, 0.014 * S, 0.018 * S, 2, 2.5), matMetal, false);
            frame.position.set(lensPt[0], L.headH * 0.46 + lensPt[1], lensPt[2]);
            frame.rotation.y = sgn * 0.28;
            trunk.headPivot.add(frame);

            const lens = makeMesh(`shades_lens_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.078 * S, 0.054 * S, 0.018 * S, 0.014 * S, 2, 2.5), matGlass, false);
            frame.add(lens);

            const earPt = evalVinylHeadPoint(L.headH, sgn * 84, 4, 0.016 * S);
            const templeGeo = makeTaperedTube([
                [lensPt[0] + sgn * 0.042 * S, L.headH * 0.46 + lensPt[1] + 0.012 * S, lensPt[2] - 0.006 * S],
                [earPt[0], L.headH * 0.46 + earPt[1], earPt[2]]
            ], [0.006 * S, 0.005 * S], 6, 6);
            trunk.headPivot.add(makeMesh(`shades_temple_${sgn > 0 ? 'l' : 'r'}`, templeGeo, matMetal, false));
            templeGeo.dispose();
        }

        const commPt = evalVinylHeadPoint(L.headH, 92, -6, 0.018 * S);
        const earpiece = makeMesh('comms_earpiece', makeRoundedBox(0.020 * S, 0.040 * S, 0.026 * S, 0.006 * S, 2, 2.3), matLeather, false);
        earpiece.position.set(commPt[0], L.headH * 0.46 + commPt[1], commPt[2]);
        trunk.headPivot.add(earpiece);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matUniform, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.005 * S });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, cuffGeo, matLeather));
        cuffGeo.dispose();

        if (side === 'l') {
            const watch = makeMesh('officer_wristwatch', makeRoundedBox(0.036 * S, 0.028 * S, 0.024 * S, 0.006 * S, 2, 2.4), matMetal, false);
            watch.position.set(0.036 * S, -L.lowerArmLen * 0.72, 0.012 * S);
            arm.lowerAttachFrame.add(watch);
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const gloveMat = colorway === 'tactical_swat' ? matLeather : matSkin;
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, gloveMat, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const epMesh = makeMesh(`epaulette_${side}`, makeRoundedBox(0.082 * S, 0.016 * S, 0.038 * S, 0.005 * S, 2, 2.3), matVest, false);
            epMesh.position.set(sgn * (L.shoulderHalfW - 0.042 * S), trunk.toUpperTorsoY(L.torsoH - 0.014 * S), 0);
            epMesh.rotation.z = -sgn * 0.14;
            trunk.upperTorsoHost.add(epMesh);

            const epBtn = makeMesh(`epaulette_btn_${side}`, new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.010 * S, 8), matMetal, false);
            epBtn.position.set(-sgn * 0.026 * S, 0.009 * S, 0);
            epMesh.add(epBtn);
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.035 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.12 * S * (0.88 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.13 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.13 * S), { oval: 0.72 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, matVest);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimBand = makeMesh(`pauldron_trim_${side}`, makeRoundedBox(pW * 0.72, 0.016 * S, 0.026 * S, 0.005 * S, 1, 2.2), matMetal, false);
            trimBand.position.set(sgn * (pW * 0.36), 0.036 * S, 0);
            trimBand.rotation.z = -sgn * 0.38;
            pPivot.add(trimBand);
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matUniform, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        if (pauldronsTier >= 2 || colorway === 'tactical_swat') {
            const padGeo = makeCurvedPatch(0.095 * S, 0.095 * S, 0.018 * S, 3.2, 2.2, { oval: 0.78 });
            const kneePad = makeMesh(`knee_pad_${side}`, padGeo, matLeather);
            kneePad.position.set(0, -0.02 * S, 0.058 * S);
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
    addSocket('hip_holster_r', trunk.hipsPivot, [-(L.torsoW * 0.56), 0.04 * S, 0.02 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['weapon_ranged', 'tool']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.56, 0.06 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tool']
    });

    addAutoCollider(animGroup, { name: 'col_police_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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