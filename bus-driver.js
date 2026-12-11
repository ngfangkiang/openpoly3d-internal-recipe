// Asset: bus_driver | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Shading: hybrid
// Friendly stylized vinyl-chibi city bus driver with peaked cap, glasses, uniform blazer, badge, and fare satchel.

export const meta = {
    id: 'bus_driver',
    name: 'City Bus Driver',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'bus_driver', 'transit', 'urban', 'uniform', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_navy', options: ['metro_navy', 'express_teal', 'school_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.9, max: 1.2, step: 0.06 },
        headgearStyle: { type: 'select', group: 'structure', default: 'peaked_cap', options: ['peaked_cap', 'comm_headset', 'bare_hair'] },
        hasVestAndSatchel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Metro Captain', values: { colorway: 'metro_navy', accentColor: '', buildWidth: 1.04, headgearStyle: 'peaked_cap', hasVestAndSatchel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Off-Duty Shift', values: { colorway: 'express_teal', accentColor: '', buildWidth: 0.9, headgearStyle: 'bare_hair', hasVestAndSatchel: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Senior Inspector', values: { colorway: 'metro_navy', accentColor: '', buildWidth: 1.2, headgearStyle: 'peaked_cap', hasVestAndSatchel: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Express', values: { colorway: 'express_teal', accentColor: '#00E5FF', buildWidth: 1.04, headgearStyle: 'comm_headset', hasVestAndSatchel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'School Route', values: { colorway: 'school_amber', accentColor: '#FF9E2C', buildWidth: 0.96, headgearStyle: 'peaked_cap', hasVestAndSatchel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['city_transit_bus', 'bus_stop_shelter', 'ticket_fare_box', 'traffic_cone_barrier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeVinylHead, evalVinylHeadPoint, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_navy', 'express_teal', 'school_amber'], 'metro_navy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.9, 1.2, 1.04);
    const headgearStyle = pick(options.headgearStyle, ['peaked_cap', 'comm_headset', 'bare_hair'], 'peaked_cap');
    const hasVestAndSatchel = options.hasVestAndSatchel !== undefined ? Boolean(options.hasVestAndSatchel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, headgearStyle, hasVestAndSatchel, nightMode, scale: S });

    const PALETTES = {
        metro_navy: {
            uniform: '#2A446B', shirt: '#D2E4F5', trousers: '#2B323D', tie: '#C93B4B',
            leather: '#4A3122', brass: '#D8A648', skin: '#F4C6A8', hair: '#352822',
            eye: '#3B6EA5', reflective: '#F5C443', led: '#38E89E', capVisor: '#1E232B'
        },
        express_teal: {
            uniform: '#236C75', shirt: '#F2EFE6', trousers: '#313944', tie: '#D96B38',
            leather: '#3E2D24', brass: '#CFD8E3', skin: '#ECC0A0', hair: '#272C36',
            eye: '#2A7F8A', reflective: '#4CE0F5', led: '#00E5FF', capVisor: '#1C222A'
        },
        school_amber: {
            uniform: '#C88D2B', shirt: '#F5F7FA', trousers: '#283852', tie: '#2A5596',
            leather: '#5A3A22', brass: '#DFAD4C', skin: '#F4C6A8', hair: '#4A3427',
            eye: '#5D7B4A', reflective: '#FFAE34', led: '#FF9E2C', capVisor: '#232833'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.metro_navy;
    const ledHex = resolveHex(accentColor, pal.led);
    const reflHex = resolveHex(accentColor, pal.reflective);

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

    const matSkin = makeMat('mat_driver_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_driver_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matUniform = makeMat('mat_driver_uniform', 'primary_surface', { color: pal.uniform, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matShirt = makeMat('mat_driver_shirt', 'cloth_accent', { color: pal.shirt, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matTrousers = makeMat('mat_driver_trousers', 'secondary_trim', { color: pal.trousers, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matTie = makeMat('mat_driver_tie', 'cloth_accent', { color: pal.tie, roughness: 0.62, metalness: 0.04 });
    const matLeather = makeMat('mat_driver_leather', 'secondary_trim', { color: pal.leather, roughness: 0.66, metalness: 0.04, microKind: 'leather' });
    const matRubber = makeMat('mat_driver_rubber', 'secondary_trim', { color: pal.capVisor, roughness: 0.78, metalness: 0.04, microKind: 'rubber' });
    const matVisor = makeMat('mat_driver_cap_visor', 'secondary_trim', { color: pal.capVisor, roughness: 0.16, metalness: 0.12 });
    const matBrass = makeMat('mat_driver_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matSteel = makeMat('mat_driver_steel', 'metal_hardware', { color: '#B4C0CC', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86 });
    const matHair = makeMat('mat_driver_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGlass = makeMat('mat_driver_glasses', 'glass_clear', {
        color: '#BCE6FA', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matReflective = makeMat('mat_driver_reflective', 'emissive_core', {
        color: reflHex, roughness: 0.36, metalness: 0.18,
        emissive: reflHex, emissiveIntensity: nightMode ? 0.85 : 0.08,
        dayEmissive: reflHex, dayEmissiveIntensity: 0.08,
        nightEmissive: reflHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    const matLed = makeMat('mat_driver_led', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.10,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.30,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const badgeDecalMat = makeCanvasDecal('mat_transit_badge_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#1E3354';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F2C96B';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F2C96B';
        ctx.fillRect(cx - w * 0.22, cy - h * 0.16, w * 0.44, h * 0.26);
        ctx.fillStyle = '#1E3354';
        ctx.fillRect(cx - w * 0.17, cy - h * 0.11, w * 0.15, h * 0.11);
        ctx.fillRect(cx + w * 0.02, cy - h * 0.11, w * 0.15, h * 0.11);
        ctx.fillStyle = '#F2C96B';
        ctx.beginPath();
        ctx.arc(cx - w * 0.12, cy + h * 0.14, w * 0.055, 0, Math.PI * 2);
        ctx.arc(cx + w * 0.12, cy + h * 0.14, w * 0.055, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.35 });

    const backPatchDecalMat = makeCanvasDecal('mat_back_transit_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1F2F4A';
        ctx.fillRect(w * 0.06, h * 0.16, w * 0.88, h * 0.68);
        ctx.strokeStyle = '#F5C443';
        ctx.lineWidth = h * 0.06;
        ctx.strokeRect(w * 0.09, h * 0.21, w * 0.82, h * 0.58);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.30)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('METRO', w * 0.5, h * 0.42, w * 0.74);
        ctx.fillStyle = '#F5C443';
        ctx.font = `bold ${Math.round(h * 0.20)}px sans-serif`;
        ctx.fillText('TRANSIT 08', w * 0.5, h * 0.66, w * 0.74);
    }, { width: 256, height: 128, roughness: 0.62, metalness: 0.05 });

    const watchDecalMat = makeCanvasDecal('mat_watch_dial_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#FFF8EC';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2B323D';
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx, cy - h * 0.28);
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + w * 0.22, cy + h * 0.06);
        ctx.stroke();
    }, { size: 128, clipCircle: true, roughness: 0.16, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_navy;
        const lHex = rHex(applied.accentColor, p.led);
        const rColor = rHex(applied.accentColor, p.reflective);
        if (matByName.mat_driver_uniform) matByName.mat_driver_uniform.color.set(p.uniform);
        if (matByName.mat_driver_shirt) matByName.mat_driver_shirt.color.set(p.shirt);
        if (matByName.mat_driver_trousers) matByName.mat_driver_trousers.color.set(p.trousers);
        if (matByName.mat_driver_tie) matByName.mat_driver_tie.color.set(p.tie);
        if (matByName.mat_driver_leather) matByName.mat_driver_leather.color.set(p.leather);
        if (matByName.mat_driver_brass) matByName.mat_driver_brass.color.set(p.brass);
        if (matByName.mat_driver_hair) matByName.mat_driver_hair.color.set(p.hair);
        if (matByName.mat_driver_reflective) {
            matByName.mat_driver_reflective.color.set(rColor);
            setDayEmissive(matByName.mat_driver_reflective, rColor, 0.08);
            setNightEmissive(matByName.mat_driver_reflective, rColor, 0.85);
        }
        if (matByName.mat_driver_led) {
            matByName.mat_driver_led.color.set(lHex);
            setDayEmissive(matByName.mat_driver_led, lHex, 0.30);
            setNightEmissive(matByName.mat_driver_led, lHex, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matTrousers);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('driver_torso_shirt', torsoSpec.makeTorsoGeo(), matShirt));
    trunk.torsoPivot.add(torsoMesh);

    const jacketGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 44, lapelFlare: 0.015 * S, hemFlare: 0.020 * S
    });
    const jacketMesh = markNamedPart(makeMesh('driver_jacket', jacketGeo, matUniform));
    trunk.torsoPivot.add(jacketMesh);
    jacketGeo.dispose();

    // Sculpted shirt collar around neck_column
    const collarGeo = makeLatheProfile([
        [0, -0.022 * S], [0.066 * S, -0.022 * S], [0.078 * S, -0.008 * S],
        [0.074 * S, 0.020 * S], [0.060 * S, 0.024 * S], [0, 0.024 * S]
    ], 18);
    const collarMesh = makeMesh('shirt_collar', collarGeo, matShirt);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.002 * S), 0.004 * S);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    // Necktie tucked inside open uniform blazer front
    const tieKnotPos = torsoSpec.evalSurfaceAt(L.torsoH * 0.88, 0, 0.010 * S);
    const tieKnot = makeMesh('tie_knot', makeRoundedBox(0.034 * S, 0.032 * S, 0.022 * S, 0.008 * S, 2, 2.4), matTie, false);
    tieKnot.position.set(0, trunk.toUpperTorsoY(tieKnotPos[1]), tieKnotPos[2]);
    trunk.upperTorsoHost.add(tieKnot);

    const tieBladePts = [
        [-0.013 * S, 0.115 * S], [0.013 * S, 0.115 * S],
        [0.024 * S, -0.070 * S], [0, -0.108 * S], [-0.024 * S, -0.070 * S]
    ];
    const tieBladeGeo = makeBeveledExtrude(tieBladePts, 0.010 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 });
    const tieMidPos = torsoSpec.evalSurfaceAt(L.torsoH * 0.56, 0, 0.012 * S);
    const tieBlade = makeMesh('tie_blade', tieBladeGeo, matTie, false);
    tieBlade.position.set(0, trunk.toUpperTorsoY(tieMidPos[1]), tieMidPos[2]);
    trunk.upperTorsoHost.add(tieBlade);
    tieBladeGeo.dispose();

    const tieClip = makeMesh('tie_clip', makeRoundedBox(0.038 * S, 0.008 * S, 0.014 * S, 0.002 * S, 1, 2.4), matBrass, false);
    tieClip.position.set(0.004 * S, trunk.toUpperTorsoY(tieMidPos[1] - 0.008 * S), tieMidPos[2] + 0.008 * S);
    trunk.upperTorsoHost.add(tieClip);

    // Shoulder epaulettes with rank stripes & brass buttons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const epX = sgn * (L.torsoW * 0.36);
        const epY = trunk.toUpperTorsoY(L.torsoH * 0.945);
        const epMesh = makeMesh(`epaulette_${side}`, makeRoundedBox(0.088 * S, 0.016 * S, 0.044 * S, 0.005 * S, 2, 2.4), matTrousers);
        epMesh.position.set(epX, epY, -0.004 * S);
        epMesh.rotation.set(0, 0, -sgn * 0.18);
        trunk.upperTorsoHost.add(epMesh);

        const epStripe = makeMesh(`epaulette_stripe_${side}`, makeRoundedBox(0.024 * S, 0.020 * S, 0.046 * S, 0.003 * S, 1, 2.4), matBrass, false);
        epStripe.position.set(epX + sgn * 0.018 * S, epY - 0.002 * S, -0.004 * S);
        epStripe.rotation.set(0, 0, -sgn * 0.18);
        trunk.upperTorsoHost.add(epStripe);

        const epBtn = makeMesh(`epaulette_btn_${side}`, new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.012 * S, 8), matBrass, false);
        epBtn.position.set(epX - sgn * 0.026 * S, epY + 0.008 * S, -0.004 * S);
        trunk.upperTorsoHost.add(epBtn);
    }

    // Left breast pocket & circular brass transit crest badge
    const pocketPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, 0.44, 0.004 * S);
    const pocketMesh = makeMesh('chest_pocket_l', makeRoundedBox(0.068 * S, 0.064 * S, 0.018 * S, 0.006 * S, 2, 2.4), matUniform);
    pocketMesh.position.set(pocketPos[0], trunk.toUpperTorsoY(pocketPos[1]), pocketPos[2]);
    pocketMesh.rotation.y = 0.34;
    trunk.upperTorsoHost.add(pocketMesh);

    const rBadge = 0.024 * S;
    const badgePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.78, 0.44, 0.008 * S);
    const badgeMesh = makeMesh('transit_badge', new THREE.CylinderGeometry(rBadge, rBadge * 1.06, 0.012 * S, 16), matBrass);
    badgeMesh.position.set(badgePos[0], trunk.toUpperTorsoY(badgePos[1]), badgePos[2]);
    badgeMesh.rotation.set(Math.PI * 0.5, 0, -0.34);
    trunk.upperTorsoHost.add(badgeMesh);
    mountSurfaceDecal('transit_badge_decal', badgeMesh, badgeDecalMat, [rBadge * 1.76, rBadge * 1.76], {
        face: '+y', shape: 'circle', surfaceOffset: 0.004, parent: trunk.upperTorsoHost
    });

    // Jacket front brass buttons
    for (let i = 0; i < 2; i++) {
        const bY = L.torsoH * (0.28 + i * 0.14);
        const bPos = torsoSpec.evalOuterSurfaceAt(bY, 0.32, 0.006 * S);
        const btn = makeMesh(`jacket_btn_${i + 1}`, new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.010 * S, 8), matBrass, false);
        btn.position.set(bPos[0], bPos[1], bPos[2]);
        btn.rotation.set(Math.PI * 0.5, 0, -0.22);
        trunk.torsoPivot.add(btn);
    }

    // Back focal detail: upper transit yoke + reflective safety stripe + METRO TRANSIT patch
    const backYokePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, Math.PI, 0.005 * S);
    const backYoke = markNamedPart(makeMesh('back_transit_yoke', makeRoundedBox(L.torsoW * 0.68, 0.11 * S, 0.020 * S, 0.008 * S, 2, 2.4), matTrousers));
    backYoke.position.set(0, trunk.toUpperTorsoY(backYokePos[1]), backYokePos[2] - 0.004 * S);
    trunk.upperTorsoHost.add(backYoke);
    mountSurfaceDecal('back_transit_patch', backYoke, backPatchDecalMat, [L.torsoW * 0.56, 0.088 * S], {
        face: '-z', surfaceOffset: 0.0045, parent: trunk.upperTorsoHost
    });

    const backStripePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.42, Math.PI, 0.006 * S);
    const backStripe = makeMesh('back_safety_stripe', makeRoundedBox(L.torsoW * 0.74, 0.028 * S, 0.018 * S, 0.006 * S, 2, 2.4), matReflective, false);
    backStripe.position.set(0, trunk.toUpperTorsoY(backStripePos[1]), backStripePos[2] - 0.002 * S);
    trunk.upperTorsoHost.add(backStripe);

    // Waist belt, brass buckle, belt loops & asymmetric right-hip keyring
    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.132 * S, { overOuterGarment: true, thickness: 0.015 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('driver_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.094 * S, 0, 0.004 * S);
    const buckle = makeMesh('belt_buckle', makeRoundedBox(0.058 * S, 0.048 * S, 0.022 * S, 0.007 * S, 2, 2.5), matBrass, false);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const loopPos = torsoSpec.evalOuterSurfaceAt(0.094 * S, sgn * 0.55, 0.005 * S);
        const loop = makeMesh(`belt_loop_${side}`, makeRoundedBox(0.016 * S, 0.086 * S, 0.016 * S, 0.004 * S, 1, 2.4), matLeather, false);
        loop.position.set(loopPos[0], loopPos[1], loopPos[2]);
        trunk.torsoPivot.add(loop);
    }

    const keyPos = torsoSpec.evalOuterSurfaceAt(0.068 * S, -1.25, 0.012 * S);
    const keyRing = makeMesh('hip_key_ring', new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 8, 16), matSteel, false);
    keyRing.position.set(keyPos[0], keyPos[1], keyPos[2]);
    keyRing.rotation.y = Math.PI * 0.5;
    trunk.torsoPivot.add(keyRing);

    const keyFob = makeMesh('hip_key_fob', makeRoundedBox(0.014 * S, 0.042 * S, 0.024 * S, 0.005 * S, 2, 2.4), matBrass, false);
    keyFob.position.set(keyPos[0] - 0.006 * S, keyPos[1] - 0.028 * S, keyPos[2]);
    trunk.torsoPivot.add(keyFob);

    // Left lapel dispatch radio mic + coiled cord + glowing status LED
    const radioPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.80, -0.52, 0.010 * S);
    const radioMic = makeMesh('shoulder_radio_mic', makeRoundedBox(0.036 * S, 0.056 * S, 0.024 * S, 0.007 * S, 2, 2.4), matRubber);
    radioMic.position.set(radioPos[0], trunk.toUpperTorsoY(radioPos[1]), radioPos[2]);
    radioMic.rotation.y = -0.38;
    trunk.upperTorsoHost.add(radioMic);

    const radioLed = makeMesh('radio_status_led', new THREE.SphereGeometry(0.0065 * S, 8, 8), matLed, false);
    radioLed.position.set(radioPos[0] - 0.008 * S, trunk.toUpperTorsoY(radioPos[1] + 0.016 * S), radioPos[2] + 0.011 * S);
    trunk.upperTorsoHost.add(radioLed);

    const radioCordGeo = makeTaperedTube([
        [radioPos[0], trunk.toUpperTorsoY(radioPos[1] - 0.026 * S), radioPos[2]],
        [radioPos[0] - 0.026 * S, trunk.toUpperTorsoY(L.torsoH * 0.56), radioPos[2] - 0.018 * S],
        [radioPos[0] - 0.032 * S, trunk.toUpperTorsoY(L.torsoH * 0.36), radioPos[2] - 0.055 * S]
    ], 0.006 * S, 12, 6);
    trunk.upperTorsoHost.add(makeMesh('radio_cord', radioCordGeo, matRubber, false));
    radioCordGeo.dispose();

    // Optional crossbody fare satchel + coin-changer dispenser + high-vis piping
    if (hasVestAndSatchel) {
        const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.65, 0.014 * S);
        const strapEnd = torsoSpec.evalOuterSurfaceAt(0.07 * S, -1.65, 0.018 * S);
        const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
            mode: 'cross_chest', clearance: 0.022 * S, strapWidth: 0.032 * S, strapThick: 0.010 * S, inBackMountSpace: false
        });
        trunk.torsoPivot.add(markNamedPart(makeMesh('satchel_strap', strapGeo, matLeather)));
        strapGeo.dispose();

        const bagPos = torsoSpec.evalOuterSurfaceAt(0.04 * S, -1.62, 0.042 * S);
        const bagGroup = makeGroup('fare_satchel_group');
        bagGroup.position.set(bagPos[0], bagPos[1] - 0.03 * S, bagPos[2]);
        bagGroup.rotation.set(0, -0.15, -0.10);
        trunk.torsoPivot.add(bagGroup);

        const bagBody = markNamedPart(makeMesh('fare_satchel_body', makeRoundedBox(0.072 * S, 0.125 * S, 0.145 * S, 0.016 * S, 2, 2.4), matLeather));
        bagGroup.add(bagBody);
        const bagFlap = makeMesh('fare_satchel_flap', makeRoundedBox(0.080 * S, 0.052 * S, 0.152 * S, 0.012 * S, 2, 2.4), matLeather);
        bagFlap.position.set(-0.004 * S, 0.040 * S, 0);
        bagGroup.add(bagFlap);
        const bagClasp = makeMesh('fare_satchel_clasp', makeRoundedBox(0.016 * S, 0.028 * S, 0.028 * S, 0.005 * S, 2, 2.4), matBrass, false);
        bagClasp.position.set(-0.042 * S, 0.016 * S, 0);
        bagGroup.add(bagClasp);

        for (let c = 0; c < 3; c++) {
            const coinTube = makeMesh(`coin_changer_tube_${c + 1}`, new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.086 * S, 10), matSteel);
            coinTube.position.set(-0.042 * S, -0.006 * S, (-0.032 + c * 0.032) * S);
            bagGroup.add(coinTube);
        }

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const hiPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.30, sgn * 0.72, 0.008 * S);
            const hiBar = makeMesh(`hivis_stripe_${side}`, makeRoundedBox(0.062 * S, 0.026 * S, 0.016 * S, 0.005 * S, 1, 2.4), matReflective, false);
            hiBar.position.set(hiPos[0], hiPos[1], hiPos[2]);
            hiBar.rotation.y = sgn * 0.58;
            trunk.torsoPivot.add(hiBar);
        }
    }

    // Neck & Vinyl Head
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('driver_head', makeVinylHead(L.headH, 20), matSkin));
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

        const blush = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.020 * S, 10, 8), matBlush, false);
        blush.scale.set(1.4, 0.7, 0.35);
        snapToSurface(blush, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 31, elevationDeg: -14, normalOffset: -0.003 * S
        });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: 'sculpted_cavity'
    });

    // Driver spectacles positioned via evalVinylHeadPoint
    const glassesGroup = makeGroup('driver_glasses');
    glassesGroup.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(glassesGroup);
    const rLens = 0.044 * S;
    const gBridgePt = evalVinylHeadPoint(L.headH, 0, -3, 0.024 * S);
    const gBridge = makeMesh('glasses_bridge', makeRoundedBox(0.036 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.4), matBrass, false);
    gBridge.position.set(0, gBridgePt[1], gBridgePt[2]);
    glassesGroup.add(gBridge);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const gPt = evalVinylHeadPoint(L.headH, sgn * 22, -4, 0.022 * S);
        const rim = makeMesh(`glasses_rim_${side}`, new THREE.TorusGeometry(rLens, 0.0055 * S, 8, 20), matBrass, false);
        rim.position.set(gPt[0], gPt[1], gPt[2]);
        rim.rotation.y = sgn * 0.16;
        glassesGroup.add(rim);

        const lens = makeMesh(`glasses_lens_${side}`, new THREE.CylinderGeometry(rLens * 0.94, rLens * 0.94, 0.004 * S, 16), matGlass, false);
        lens.position.set(gPt[0], gPt[1], gPt[2]);
        lens.rotation.set(Math.PI * 0.5, 0, -sgn * 0.16);
        glassesGroup.add(lens);

        const templeStart = [gPt[0] + sgn * rLens * 0.96, gPt[1] + 0.004 * S, gPt[2] - 0.004 * S];
        const templeMid = evalVinylHeadPoint(L.headH, sgn * 84, -2, 0.012 * S);
        const templeEnd = evalVinylHeadPoint(L.headH, sgn * 102, -8, 0.006 * S);
        const templeGeo = makeTaperedTube([templeStart, templeMid, templeEnd], 0.0045 * S, 10, 6);
        glassesGroup.add(makeMesh(`glasses_temple_${side}`, templeGeo, matBrass, false));
        templeGeo.dispose();
    }

    // Hair (flattens under peaked cap, shows ahoge when bare)
    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, {
        underHelmet: headgearStyle === 'peaked_cap',
        hasAhoge: headgearStyle === 'bare_hair'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    // Headgear structure knob: peaked_cap | comm_headset | bare_hair
    if (headgearStyle === 'peaked_cap') {
        const capGroup = makeGroup('transit_peaked_cap');
        capGroup.position.set(0, L.headH * 0.46, 0);
        capGroup.rotation.set(-0.08, 0, 0.04);
        trunk.headPivot.add(capGroup);

        const rCap = L.headRx * 1.04;
        const capBandGeo = makeLatheProfile([
            [0, 0.118 * S], [rCap * 0.96, 0.118 * S], [rCap * 1.02, 0.132 * S],
            [rCap * 1.00, 0.172 * S], [0, 0.172 * S]
        ], 24, [1.0, 1.0, 0.96]);
        capGroup.add(markNamedPart(makeMesh('cap_band', capBandGeo, matTrousers)));
        capBandGeo.dispose();

        const capCrownGeo = makeLatheProfile([
            [0, 0.168 * S], [rCap * 0.99, 0.168 * S], [rCap * 1.16, 0.214 * S],
            [rCap * 1.12, 0.246 * S], [rCap * 0.65, 0.264 * S], [0, 0.268 * S]
        ], 24, [1.02, 1.0, 1.04]);
        capGroup.add(markNamedPart(makeMesh('cap_crown', capCrownGeo, matUniform)));
        capCrownGeo.dispose();

        const visorPts = [
            [-rCap * 0.88, 0.02 * S], [rCap * 0.88, 0.02 * S],
            [rCap * 0.72, 0.115 * S], [0, 0.152 * S], [-rCap * 0.72, 0.115 * S]
        ];
        const visorGeo = makeBeveledExtrude(visorPts, 0.016 * S, 0.005 * S, { axis: 'y', bevelSegments: 2 });
        const capVisor = markNamedPart(makeMesh('cap_visor_bill', visorGeo, matVisor));
        capVisor.position.set(0, 0.118 * S, rCap * 0.72);
        capVisor.rotation.x = 0.22;
        capGroup.add(capVisor);
        visorGeo.dispose();

        const cordPts = [];
        for (let i = 0; i <= 8; i++) {
            const a = (-0.42 + (i / 8) * 0.84) * Math.PI;
            cordPts.push([Math.sin(a) * rCap * 1.03, 0.134 * S, Math.cos(a) * rCap * 0.98]);
        }
        const cordGeo = makeTaperedTube(cordPts, 0.008 * S, 16, 8);
        capGroup.add(makeMesh('cap_gold_cord', cordGeo, matBrass, false));
        cordGeo.dispose();

        const rCapBadge = 0.026 * S;
        const capBadge = makeMesh('cap_front_badge', new THREE.CylinderGeometry(rCapBadge, rCapBadge * 1.05, 0.014 * S, 16), matBrass);
        capBadge.position.set(0, 0.184 * S, rCap * 1.01);
        capBadge.rotation.x = Math.PI * 0.5 - 0.18;
        capGroup.add(capBadge);
        mountSurfaceDecal('cap_badge_decal', capBadge, badgeDecalMat, [rCapBadge * 1.72, rCapBadge * 1.72], {
            face: '+y', shape: 'circle', surfaceOffset: 0.004, parent: capGroup
        });
    } else if (headgearStyle === 'comm_headset') {
        const hsGroup = makeGroup('driver_comm_headset');
        hsGroup.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hsGroup);

        const archPts = [];
        for (let i = 0; i <= 8; i++) {
            const az = i < 4 ? -90 : (i > 4 ? 90 : 0);
            const el = i <= 4 ? (-4 + (i / 4) * 94) : (90 - ((i - 4) / 4) * 94);
            archPts.push(evalVinylHeadPoint(L.headH, az, el, 0.026 * S));
        }
        const archGeo = makeTaperedTube(archPts, 0.014 * S, 18, 8, { profile: 'strap', aspect: 0.55 });
        hsGroup.add(markNamedPart(makeMesh('headset_band', archGeo, matRubber)));
        archGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const cupPt = evalVinylHeadPoint(L.headH, sgn * 90, -6, 0.016 * S);
            const cup = makeMesh(`headset_earcup_${side}`, new THREE.CylinderGeometry(0.044 * S, 0.048 * S, 0.032 * S, 14), matRubber);
            cup.position.set(cupPt[0], cupPt[1], cupPt[2]);
            cup.rotation.z = Math.PI * 0.5;
            hsGroup.add(cup);

            const ring = makeMesh(`headset_ring_${side}`, new THREE.TorusGeometry(0.034 * S, 0.005 * S, 8, 16), matLed, false);
            ring.position.set(cupPt[0] + sgn * 0.016 * S, cupPt[1], cupPt[2]);
            ring.rotation.y = Math.PI * 0.5;
            hsGroup.add(ring);
        }

        const boomStart = evalVinylHeadPoint(L.headH, 90, -10, 0.024 * S);
        const boomMid = evalVinylHeadPoint(L.headH, 42, -22, 0.034 * S);
        const boomEnd = evalVinylHeadPoint(L.headH, 10, -24, 0.036 * S);
        const boomGeo = makeTaperedTube([boomStart, boomMid, boomEnd], 0.0055 * S, 12, 6);
        hsGroup.add(makeMesh('headset_mic_boom', boomGeo, matSteel, false));
        boomGeo.dispose();

        const micTip = makeMesh('headset_mic_tip', new THREE.SphereGeometry(0.013 * S, 10, 8), matRubber, false);
        micTip.position.set(boomEnd[0], boomEnd[1], boomEnd[2]);
        hsGroup.add(micTip);
    }

    // Skinned Arms, Jacket/Shirt Cuffs, Wristwatch & Vinyl Mitten Hands
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matUniform, {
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
            yStartFrac: 0.58, yEndFrac: 0.84, clearance: 0.014 * S, flareTop: 0.006 * S, flareBot: 0.008 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, sleeveCuffGeo, matUniform));
        sleeveCuffGeo.dispose();

        const shirtCuffGeo = makeConformedLimbCuff(arm, {
            yStartFrac: 0.82, yEndFrac: 0.96, clearance: 0.009 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`shirt_cuff_${side}`, shirtCuffGeo, matShirt));
        shirtCuffGeo.dispose();

        if (side === 'l') {
            const rWatch = 0.018 * S;
            const watchStrap = makeMesh('driver_watch_strap', new THREE.TorusGeometry(0.049 * S, 0.007 * S, 8, 16), matLeather, false);
            watchStrap.position.set(0, -L.lowerArmLen * 0.86, 0);
            watchStrap.rotation.x = Math.PI * 0.5;
            arm.lowerAttachFrame.add(watchStrap);

            const watchCase = makeMesh('driver_watch_case', new THREE.CylinderGeometry(rWatch, rWatch, 0.012 * S, 14), matBrass, false);
            watchCase.position.set(0.049 * S, -L.lowerArmLen * 0.86, 0.006 * S);
            watchCase.rotation.z = -Math.PI * 0.5;
            arm.lowerAttachFrame.add(watchCase);
            mountSurfaceDecal('driver_watch_dial', watchCase, watchDecalMat, [rWatch * 1.72, rWatch * 1.72], {
                face: '+y', shape: 'circle', surfaceOffset: 0.0035, parent: arm.lowerAttachFrame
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

    // Skinned Legs, Trouser Cuffs & Polished Leather Transit Shoes
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matTrousers, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const pantCuffGeo = makeConformedLimbCuff(leg, {
            yStartFrac: 0.62, yEndFrac: 0.84, clearance: 0.013 * S, flareTop: 0.005 * S, flareBot: 0.007 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`trouser_cuff_${side}`, pantCuffGeo, matTrousers));
        pantCuffGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matRubber, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: false });
    }

    // Mandatory & Role Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: 1, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.52, 0.05 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small', 'tool']
    });

    addAutoCollider(animGroup, { name: 'col_bus_driver_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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