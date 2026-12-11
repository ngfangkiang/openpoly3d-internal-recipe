// Asset: office_worker | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi stylized office worker with tailored blazer/vest/shirt variants, glasses/headset, ID lanyard, and crossbody messenger bag.
// Rig: biped_humanoid (11-joint lite_11 / 15-joint standard_15 tiered trunk + 6-channel facial morphs).

export const meta = {
    id: 'office_worker',
    name: 'Office Worker',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'office', 'business', 'modern', 'civilian', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'navy_exec', options: ['navy_exec', 'charcoal_tech', 'camel_creative'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        outfitStyle: { type: 'select', group: 'structure', default: 'blazer_suit', options: ['blazer_suit', 'vest_smart', 'shirt_sleeves'] },
        headgearStyle: { type: 'select', group: 'structure', default: 'glasses', options: ['glasses', 'headset', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Navy Executive',
            values: { colorway: 'navy_exec', accentColor: '', buildWidth: 1.0, outfitStyle: 'blazer_suit', headgearStyle: 'glasses', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Casual Intern',
            values: { colorway: 'camel_creative', accentColor: '', buildWidth: 0.9, outfitStyle: 'shirt_sleeves', headgearStyle: 'none', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Senior Director',
            values: { colorway: 'charcoal_tech', accentColor: '', buildWidth: 1.14, outfitStyle: 'blazer_suit', headgearStyle: 'headset', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Overtime Analyst',
            values: { colorway: 'charcoal_tech', accentColor: '#00E5FF', buildWidth: 1.0, outfitStyle: 'vest_smart', headgearStyle: 'headset', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Creative Lead',
            values: { colorway: 'camel_creative', accentColor: '#FF9E2C', buildWidth: 0.96, outfitStyle: 'vest_smart', headgearStyle: 'glasses', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['ergonomic_office_chair', 'standing_workstation_desk', 'leather_laptop_briefcase', 'ceramic_coffee_mug'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeVinylHead,
        evalVinylHeadPoint, inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures,
        buildStylizedHairstyle, makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand,
        buildStylizedBoot, makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['navy_exec', 'charcoal_tech', 'camel_creative'], 'navy_exec');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const outfitStyle = pick(options.outfitStyle, ['blazer_suit', 'vest_smart', 'shirt_sleeves'], 'blazer_suit');
    const headgearStyle = pick(options.headgearStyle, ['glasses', 'headset', 'none'], 'glasses');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, outfitStyle, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        navy_exec: {
            suit: '#263959', trousers: '#1C283D', shirt: '#F3F6FA', tie: '#C93B4B',
            leather: '#5A3A22', metal: '#D4A24C', skin: '#F4C6A8', hair: '#2D2420',
            frame: '#232730', led: '#00E5FF', iris: '#3A6EA5'
        },
        charcoal_tech: {
            suit: '#343B47', trousers: '#242933', shirt: '#EBF0F7', tie: '#2F6FD6',
            leather: '#2E2B2F', metal: '#B8C4D0', skin: '#F2C1A0', hair: '#262A34',
            frame: '#1E222A', led: '#00E5FF', iris: '#2F6FD6'
        },
        camel_creative: {
            suit: '#8C6848', trousers: '#3E3631', shirt: '#FFF7EC', tie: '#3B8C5A',
            leather: '#6B3E22', metal: '#D4A24C', skin: '#F4C6A8', hair: '#3B2820',
            frame: '#4A3120', led: '#FF9E2C', iris: '#4A7C59'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.navy_exec;
    const accentHex = resolveHex(accentColor, pal.tie);
    const ledHex = resolveHex(accentColor, pal.led);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.235 * S,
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
        rNeck: 0.056 * S,
        rEye: 0.064 * 0.42 * S,
        bagW: 0.19 * S,
        bagH: 0.17 * S,
        bagD: 0.075 * S
    });

    const matSkin = makeMat('mat_worker_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_worker_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.02 });
    const matShirt = makeMat('mat_worker_shirt', 'primary_surface', { color: pal.shirt, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matSuit = makeMat('mat_worker_suit', 'cloth_accent', { color: pal.suit, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matTrousers = makeMat('mat_worker_trousers', 'secondary_trim', { color: pal.trousers, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matTie = makeMat('mat_worker_tie', 'cloth_accent', { color: accentHex, roughness: 0.54, metalness: 0.04, microKind: 'cloth' });
    const matLeather = makeMat('mat_worker_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matHair = makeMat('mat_worker_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matFrame = makeMat('mat_worker_frame', 'secondary_trim', { color: pal.frame, roughness: 0.34, metalness: 0.14 });
    const matMetal = makeMat('mat_worker_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matGlass = makeMat('mat_worker_glass', 'glass_clear', {
        color: '#B8E6FA', roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.30, depthWrite: false
    });
    const matLed = makeMat('mat_worker_led', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.12,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_worker_badge_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F7F9FC';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = accentHex;
        ctx.fillRect(0, 0, w, h * 0.24);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('STAFF ID', w * 0.5, h * 0.16, w * 0.86);
        ctx.fillStyle = '#D5DFEC';
        ctx.fillRect(w * 0.12, h * 0.32, w * 0.34, h * 0.38);
        ctx.fillStyle = '#4B5A70';
        ctx.beginPath();
        ctx.arc(w * 0.29, h * 0.45, w * 0.08, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(w * 0.18, h * 0.56, w * 0.22, h * 0.14);
        ctx.fillStyle = '#24344D';
        ctx.fillRect(w * 0.52, h * 0.36, w * 0.36, h * 0.06);
        ctx.fillStyle = '#6B7A90';
        ctx.fillRect(w * 0.52, h * 0.47, w * 0.28, h * 0.045);
        ctx.fillRect(w * 0.52, h * 0.56, w * 0.32, h * 0.045);
        for (let i = 0; i < 12; i++) {
            ctx.fillStyle = i % 2 === 0 ? '#1F2937' : '#4B5563';
            const bx = w * 0.12 + i * (w * 0.064);
            ctx.fillRect(bx, h * 0.78, w * (i % 3 === 0 ? 0.042 : 0.024), h * 0.13);
        }
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.02, transparent: false });

    const matWatchDecal = makeCanvasDecal('mat_worker_watch_decal', (ctx, w, h) => {
        ctx.fillStyle = '#141923';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = ledHex;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.39, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#E8F1FA';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.5);
        ctx.lineTo(w * 0.5, h * 0.24);
        ctx.moveTo(w * 0.5, h * 0.5);
        ctx.lineTo(w * 0.72, h * 0.54);
        ctx.stroke();
    }, {
        width: 128, height: 128, clipCircle: true, roughness: 0.18, metalness: 0.08,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.15 : 0.18,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.navy_exec;
        const tHex = rHex(applied.accentColor, p.tie);
        const lHex = rHex(applied.accentColor, p.led);
        if (matByName.mat_worker_suit) matByName.mat_worker_suit.color.set(p.suit);
        if (matByName.mat_worker_trousers) matByName.mat_worker_trousers.color.set(p.trousers);
        if (matByName.mat_worker_shirt) matByName.mat_worker_shirt.color.set(p.shirt);
        if (matByName.mat_worker_tie) matByName.mat_worker_tie.color.set(tHex);
        if (matByName.mat_worker_leather) matByName.mat_worker_leather.color.set(p.leather);
        if (matByName.mat_worker_metal) matByName.mat_worker_metal.color.set(p.metal);
        if (matByName.mat_worker_frame) matByName.mat_worker_frame.color.set(p.frame);
        if (matByName.mat_worker_led) {
            matByName.mat_worker_led.color.set(lHex);
            setDayEmissive(matByName.mat_worker_led, lHex, 0.22);
            setNightEmissive(matByName.mat_worker_led, lHex, 1.35);
        }
        if (matByName.mat_worker_watch_decal) {
            setDayEmissive(matByName.mat_worker_watch_decal, lHex, 0.18);
            setNightEmissive(matByName.mat_worker_watch_decal, lHex, 1.15);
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
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matTrousers);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('worker_torso_shirt', torsoSpec.makeTorsoGeo(), matShirt));
    trunk.torsoPivot.add(torsoMesh);

    const chestFrontPt = torsoSpec.evalSurfaceAt(L.torsoH * 0.56, 0, 0.004 * S);
    const placketGeo = makeRoundedBox(0.028 * S, L.torsoH * 0.78, 0.012 * S, 0.004 * S, 2, 2.2);
    const placket = makeMesh('shirt_placket', placketGeo, matShirt);
    placket.position.set(0, L.torsoH * 0.52, chestFrontPt[2]);
    trunk.torsoPivot.add(placket);
    placketGeo.dispose();

    const tieTopPt = torsoSpec.evalSurfaceAt(L.torsoH * 0.90, 0, 0.010 * S);
    const tieMidPt = torsoSpec.evalSurfaceAt(L.torsoH * 0.54, 0, 0.014 * S);
    const tieBotPt = torsoSpec.evalSurfaceAt(L.torsoH * 0.22, 0, 0.012 * S);
    const tieKnotGeo = makeRoundedBox(0.036 * S, 0.032 * S, 0.024 * S, 0.008 * S, 2, 2.3, 0.72);
    const tieKnot = markNamedPart(makeMesh('necktie_knot', tieKnotGeo, matTie));
    tieKnot.position.set(0, tieTopPt[1], tieTopPt[2] + 0.006 * S);
    trunk.torsoPivot.add(tieKnot);
    tieKnotGeo.dispose();

    const tieBladeGeo = makeTaperedTube(
        [
            [0, tieTopPt[1] - 0.008 * S, tieTopPt[2] + 0.006 * S],
            [0, tieMidPt[1], tieMidPt[2] + 0.007 * S],
            [0, tieBotPt[1], tieBotPt[2] + 0.006 * S],
            [0, tieBotPt[1] - 0.032 * S, tieBotPt[2] + 0.004 * S]
        ],
        [0.015 * S, 0.024 * S, 0.028 * S, 0.006 * S],
        12,
        8,
        { profile: 'strap', aspect: 0.28, normalHint: [0, 0, 1] }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('necktie_blade', tieBladeGeo, matTie)));
    tieBladeGeo.dispose();

    const tieClipGeo = makeRoundedBox(0.036 * S, 0.008 * S, 0.012 * S, 0.002 * S, 2, 2.4);
    const tieClip = makeMesh('necktie_clip', tieClipGeo, matMetal);
    tieClip.position.set(0.004 * S, tieMidPt[1] + 0.018 * S, tieMidPt[2] + 0.012 * S);
    trunk.torsoPivot.add(tieClip);
    tieClipGeo.dispose();

    const collarRingGeo = makeLatheProfile([
        [0, 0],
        [L.rNeck + 0.018 * S, 0],
        [L.rNeck + 0.022 * S, 0.024 * S],
        [L.rNeck + 0.014 * S, 0.044 * S],
        [0, 0.044 * S]
    ], 16);
    const collarRing = makeMesh('shirt_collar_ring', collarRingGeo, matShirt);
    collarRing.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), 0);
    trunk.upperTorsoHost.add(collarRing);
    collarRingGeo.dispose();

    for (const sgn of [-1, 1]) {
        const wingGeo = makeRoundedBox(0.042 * S, 0.034 * S, 0.012 * S, 0.004 * S, 2, 2.2);
        const wing = makeMesh(`shirt_collar_wing_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matShirt);
        wing.position.set(sgn * 0.036 * S, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), L.rNeck + 0.014 * S);
        wing.rotation.set(0.24, sgn * 0.42, -sgn * 0.34);
        trunk.upperTorsoHost.add(wing);
        wingGeo.dispose();
    }

    if (outfitStyle === 'blazer_suit') {
        const blazerGeo = makeConformedGarmentShell(torsoSpec, -0.025 * S, L.torsoH * 0.94, {
            openFrontDeg: 46,
            clearance: 0.015 * S,
            thickness: 0.018 * S,
            lapelFlare: 0.016 * S,
            hemFlare: 0.024 * S
        });
        trunk.torsoPivot.add(markNamedPart(makeMesh('worker_blazer', blazerGeo, matSuit)));
        blazerGeo.dispose();

        for (const sgn of [-1, 1]) {
            const lapTop = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.86, sgn * 0.34, 0.002 * S);
            const lapBot = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.46, sgn * 0.24, 0.003 * S);
            const lapelGeo = makeTaperedTube(
                [lapTop, [(lapTop[0] + lapBot[0]) * 0.5 + sgn * 0.006 * S, (lapTop[1] + lapBot[1]) * 0.5, (lapTop[2] + lapBot[2]) * 0.5 + 0.004 * S], lapBot],
                [0.022 * S, 0.028 * S, 0.016 * S],
                8,
                8,
                { profile: 'strap', aspect: 0.32, normalHint: [0, 0, 1] }
            );
            trunk.torsoPivot.add(makeMesh(`blazer_lapel_${sgn > 0 ? 'l' : 'r'}`, lapelGeo, matSuit));
            lapelGeo.dispose();

            const pktPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.22, sgn * 0.62, 0.002 * S);
            const pktGeo = makeRoundedBox(0.064 * S, 0.018 * S, 0.014 * S, 0.004 * S, 2, 2.2);
            const pkt = makeMesh(`blazer_pocket_${sgn > 0 ? 'l' : 'r'}`, pktGeo, matSuit);
            pkt.position.set(pktPos[0], pktPos[1], pktPos[2]);
            pkt.rotation.y = sgn * 0.58;
            trunk.torsoPivot.add(pkt);
            pktGeo.dispose();
        }

        const psPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0.58, 0.003 * S);
        const psWeltGeo = makeRoundedBox(0.048 * S, 0.014 * S, 0.012 * S, 0.003 * S, 2, 2.2);
        const psWelt = makeMesh('blazer_chest_welt_l', psWeltGeo, matSuit);
        psWelt.position.set(psPos[0], psPos[1], psPos[2]);
        psWelt.rotation.y = 0.54;
        trunk.torsoPivot.add(psWelt);
        psWeltGeo.dispose();

        const psSilkGeo = makeRoundedBox(0.036 * S, 0.024 * S, 0.009 * S, 0.003 * S, 2, 2.2);
        const psSilk = makeMesh('blazer_pocket_square', psSilkGeo, matTie);
        psSilk.position.set(psPos[0] + 0.002 * S, psPos[1] + 0.014 * S, psPos[2] + 0.002 * S);
        psSilk.rotation.set(0, 0.54, -0.14);
        trunk.torsoPivot.add(psSilk);
        psSilkGeo.dispose();

        for (let i = 0; i < 2; i++) {
            const btnPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * (0.38 - i * 0.12), -0.22, 0.004 * S);
            const btnGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.007 * S, 8);
            const btn = makeMesh(`blazer_button_${i + 1}`, btnGeo, matFrame);
            btn.rotation.x = Math.PI * 0.5;
            btn.position.set(btnPos[0], btnPos[1], btnPos[2]);
            trunk.torsoPivot.add(btn);
            btnGeo.dispose();
        }

        const ventPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.16, Math.PI, 0.002 * S);
        const ventGeo = makeRoundedBox(0.024 * S, 0.12 * S, 0.012 * S, 0.004 * S, 2, 2.2);
        const vent = makeMesh('blazer_back_vent', ventGeo, matSuit);
        vent.position.set(ventPos[0], ventPos[1], ventPos[2]);
        trunk.torsoPivot.add(vent);
        ventGeo.dispose();
    } else if (outfitStyle === 'vest_smart') {
        const vestGeo = makeConformedGarmentShell(torsoSpec, 0.045 * S, L.torsoH * 0.88, {
            openFrontDeg: 32,
            clearance: 0.013 * S,
            thickness: 0.014 * S,
            hemFlare: 0.008 * S
        });
        trunk.torsoPivot.add(markNamedPart(makeMesh('worker_vest', vestGeo, matSuit)));
        vestGeo.dispose();

        for (let i = 0; i < 3; i++) {
            const btnPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * (0.50 - i * 0.12), -0.14, 0.004 * S);
            const btnGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.007 * S, 8);
            const btn = makeMesh(`vest_button_${i + 1}`, btnGeo, matFrame);
            btn.rotation.x = Math.PI * 0.5;
            btn.position.set(btnPos[0], btnPos[1], btnPos[2]);
            trunk.torsoPivot.add(btn);
            btnGeo.dispose();
        }

        const backCinchPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.24, Math.PI, 0.003 * S);
        const cinchGeo = makeRoundedBox(0.11 * S, 0.022 * S, 0.012 * S, 0.004 * S, 2, 2.2);
        const cinch = makeMesh('vest_back_cinch', cinchGeo, matSuit);
        cinch.position.set(backCinchPos[0], backCinchPos[1], backCinchPos[2]);
        trunk.torsoPivot.add(cinch);
        cinchGeo.dispose();

        const cinchBuckleGeo = makeRoundedBox(0.024 * S, 0.028 * S, 0.014 * S, 0.004 * S, 2, 2.4);
        const cinchBuckle = makeMesh('vest_back_buckle', cinchBuckleGeo, matMetal);
        cinchBuckle.position.set(backCinchPos[0], backCinchPos[1], backCinchPos[2] - 0.004 * S);
        trunk.torsoPivot.add(cinchBuckle);
        cinchBuckleGeo.dispose();
    } else {
        const pktPos = torsoSpec.evalSurfaceAt(L.torsoH * 0.64, 0.54, 0.004 * S);
        const pktGeo = makeRoundedBox(0.056 * S, 0.062 * S, 0.012 * S, 0.005 * S, 2, 2.2);
        const pkt = makeMesh('shirt_pocket_l', pktGeo, matShirt);
        pkt.position.set(pktPos[0], pktPos[1], pktPos[2]);
        pkt.rotation.y = 0.52;
        trunk.torsoPivot.add(pkt);
        pktGeo.dispose();

        for (let i = 0; i < 2; i++) {
            const penGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, 0.048 * S, 8);
            const pen = makeMesh(`pocket_pen_${i + 1}`, penGeo, i === 0 ? matMetal : matTie);
            pen.position.set(pktPos[0] + (i === 0 ? -0.010 : 0.008) * S, pktPos[1] + 0.024 * S, pktPos[2] + 0.003 * S);
            pen.rotation.z = (i === 0 ? 0.08 : -0.10);
            trunk.torsoPivot.add(pen);
            penGeo.dispose();
        }
    }

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.048 * S, 0.115 * S, { overOuterGarment: true, thickness: 0.014 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('worker_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.082 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.048 * S, 0.040 * S, 0.018 * S, 0.006 * S, 2, 2.5);
    const buckle = makeMesh('belt_buckle', buckleGeo, matMetal);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const badgeAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.44, -0.44, 0.012 * S);
    const lanNeckR = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.92, -0.72, 0.008 * S);
    const lanNeckL = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.92, 0.72, 0.008 * S);
    const lanMidR = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, -0.56, 0.011 * S);
    const lanMidL = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0.16, 0.014 * S);
    const lanyardGeo = makeTaperedTube(
        [lanNeckR, lanMidR, [badgeAnchor[0], badgeAnchor[1] + 0.036 * S, badgeAnchor[2]], lanMidL, lanNeckL],
        [0.008 * S, 0.008 * S, 0.009 * S, 0.008 * S, 0.008 * S],
        18,
        6,
        { profile: 'strap', aspect: 0.35, normalHint: [0, 0, 1] }
    );
    trunk.torsoPivot.add(makeMesh('id_lanyard_strap', lanyardGeo, matTie));
    lanyardGeo.dispose();

    const badgeClipGeo = makeRoundedBox(0.018 * S, 0.022 * S, 0.014 * S, 0.004 * S, 2, 2.2);
    const badgeClip = makeMesh('id_badge_clip', badgeClipGeo, matMetal);
    badgeClip.position.set(badgeAnchor[0], badgeAnchor[1] + 0.038 * S, badgeAnchor[2]);
    badgeClip.rotation.y = -0.38;
    trunk.torsoPivot.add(badgeClip);
    badgeClipGeo.dispose();

    const badgeGeo = makeRoundedBox(0.060 * S, 0.076 * S, 0.012 * S, 0.005 * S, 2, 2.2);
    const badgeMesh = markNamedPart(makeMesh('id_badge_holder', badgeGeo, matFrame));
    badgeMesh.position.set(badgeAnchor[0], badgeAnchor[1], badgeAnchor[2]);
    badgeMesh.rotation.y = -0.38;
    trunk.torsoPivot.add(badgeMesh);
    badgeGeo.dispose();

    mountSurfaceDecal('id_badge_face', badgeMesh, matBadgeDecal, [0.050 * S, 0.064 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: trunk.torsoPivot
    });

    const badgeLedGeo = new THREE.SphereGeometry(0.0055 * S, 8, 8);
    const badgeLed = makeMesh('id_badge_nfc_led', badgeLedGeo, matLed, false);
    badgeLed.position.set(badgeAnchor[0] + 0.016 * S, badgeAnchor[1] + 0.028 * S, badgeAnchor[2] + 0.006 * S);
    trunk.torsoPivot.add(badgeLed);
    badgeLedGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.94, 1.38, 0.012 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.05 * S, -1.65, 0.014 * S);
    const bagStrapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest',
        inBackMountSpace: false,
        clearance: 0.022 * S,
        strapWidth: 0.032 * S,
        strapThick: 0.010 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('messenger_bag_strap', bagStrapGeo, matLeather)));
    bagStrapGeo.dispose();

    const shoulderPadPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.94, 1.48, 0.022 * S);
    const shoulderPadGeo = makeRoundedBox(0.052 * S, 0.020 * S, 0.088 * S, 0.008 * S, 2, 2.3);
    const shoulderPad = makeMesh('messenger_strap_pad', shoulderPadGeo, matLeather);
    shoulderPad.position.set(shoulderPadPos[0], shoulderPadPos[1], shoulderPadPos[2]);
    shoulderPad.rotation.z = -0.18;
    trunk.torsoPivot.add(shoulderPad);
    shoulderPadGeo.dispose();

    const bagHost = markNamedPart(makeMesh(
        'messenger_bag_body',
        makeRoundedBox(L.bagD, L.bagH, L.bagW, 0.018 * S, 2, 2.3),
        matLeather
    ));
    const bagX = -(pelvisW * 0.5 + L.bagD * 0.34);
    const bagY = 0.02 * S;
    const bagZ = -0.045 * S;
    bagHost.position.set(bagX, bagY, bagZ);
    bagHost.rotation.set(0.06, -0.22, -0.08);
    trunk.hipsPivot.add(bagHost);

    const bagFlapGeo = makeRoundedBox(L.bagD + 0.016 * S, L.bagH * 0.56, L.bagW + 0.012 * S, 0.014 * S, 2, 2.3);
    const bagFlap = makeMesh('messenger_bag_flap', bagFlapGeo, matLeather);
    bagFlap.position.set(-0.006 * S, L.bagH * 0.24, 0);
    bagHost.add(bagFlap);
    bagFlapGeo.dispose();

    for (const zOff of [-0.048 * S, 0.048 * S]) {
        const strapTagGeo = makeRoundedBox(0.012 * S, 0.056 * S, 0.018 * S, 0.004 * S, 2, 2.2);
        const strapTag = makeMesh(`bag_clasp_strap_${zOff < 0 ? 'rear' : 'fwd'}`, strapTagGeo, matFrame);
        strapTag.position.set(-(L.bagD * 0.5 + 0.010 * S), -0.008 * S, zOff);
        bagHost.add(strapTag);
        strapTagGeo.dispose();

        const bklGeo = makeRoundedBox(0.014 * S, 0.022 * S, 0.024 * S, 0.004 * S, 2, 2.4);
        const bkl = makeMesh(`bag_brass_buckle_${zOff < 0 ? 'rear' : 'fwd'}`, bklGeo, matMetal);
        bkl.position.set(-(L.bagD * 0.5 + 0.013 * S), -0.022 * S, zOff);
        bagHost.add(bkl);
        bklGeo.dispose();
    }

    const bagRingGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 6, 12);
    const bagRing = makeMesh('bag_strap_ring', bagRingGeo, matMetal);
    bagRing.position.set(0, L.bagH * 0.52, L.bagW * 0.36);
    bagRing.rotation.y = Math.PI * 0.5;
    bagHost.add(bagRing);
    bagRingGeo.dispose();

    const neckGeo = new THREE.CylinderGeometry(L.rNeck * 0.96, L.rNeck * 1.06, 0.11 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const headMesh = markNamedPart(makeMesh('worker_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye,
            irisColor: pal.iris,
            pupilShape: 'round',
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
            normalOffset: -L.rEye * 0.22
        });

        const blushGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
        blushGeo.scale(1.35, 0.72, 0.45);
        const blush = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, {
            parent: trunk.headPivot,
            azimuthDeg: sgn * 31,
            elevationDeg: -14,
            normalOffset: -0.004 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle,
        mouthStyle: 'sculpted_cavity'
    });

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        hasAhoge: true,
        partXRatio: 0.26
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'glasses') {
        const headCy = L.headH * 0.46;
        const gBridgePt = evalVinylHeadPoint(L.headH, 0, -2, 0.022 * S);
        const bridgeGeo = makeRoundedBox(0.044 * S, 0.010 * S, 0.010 * S, 0.003 * S, 2, 2.2);
        const bridge = makeMesh('glasses_bridge', bridgeGeo, matFrame);
        bridge.position.set(0, headCy + gBridgePt[1], gBridgePt[2]);
        trunk.headPivot.add(bridge);
        bridgeGeo.dispose();

        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const lensPt = evalVinylHeadPoint(L.headH, sgn * 22, -4, 0.024 * S);
            const rimGeo = new THREE.TorusGeometry(0.042 * S, 0.0058 * S, 8, 20);
            rimGeo.scale(1.12, 0.90, 1.0);
            const rim = makeMesh(`glasses_rim_${side}`, rimGeo, matFrame);
            rim.position.set(lensPt[0], headCy + lensPt[1], lensPt[2]);
            rim.rotation.y = sgn * 0.24;
            trunk.headPivot.add(rim);
            rimGeo.dispose();

            const lensGeo = new THREE.CylinderGeometry(0.038 * S, 0.038 * S, 0.004 * S, 16);
            lensGeo.rotateX(Math.PI * 0.5);
            lensGeo.scale(1.10, 0.88, 1.0);
            const lens = makeMesh(`glasses_lens_${side}`, lensGeo, matGlass, false);
            lens.position.set(lensPt[0], headCy + lensPt[1], lensPt[2]);
            lens.rotation.y = sgn * 0.24;
            trunk.headPivot.add(lens);
            lensGeo.dispose();

            const hingePt = evalVinylHeadPoint(L.headH, sgn * 44, -2, 0.024 * S);
            const templeMid = evalVinylHeadPoint(L.headH, sgn * 72, 0, 0.018 * S);
            const earHook = evalVinylHeadPoint(L.headH, sgn * 92, -6, 0.012 * S);
            const templeGeo = makeTaperedTube(
                [
                    [hingePt[0], headCy + hingePt[1], hingePt[2]],
                    [templeMid[0], headCy + templeMid[1], templeMid[2]],
                    [earHook[0], headCy + earHook[1], earHook[2]]
                ],
                [0.005 * S, 0.0055 * S, 0.0045 * S],
                10,
                6,
                { profile: 'rect', aspect: 1.4, normalHint: [0, 1, 0] }
            );
            trunk.headPivot.add(makeMesh(`glasses_temple_${side}`, templeGeo, matFrame));
            templeGeo.dispose();
        }
    } else if (headgearStyle === 'headset') {
        const headCy = L.headH * 0.46;
        const bandPts = [];
        for (let i = 0; i <= 8; i++) {
            const t = i / 8;
            const elev = -4 + Math.sin(t * Math.PI) * 94;
            const az = t < 0.5 ? -90 : (t > 0.5 ? 90 : 0);
            const p = evalVinylHeadPoint(L.headH, az, elev, 0.036 * S);
            bandPts.push([p[0], headCy + p[1], p[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, [0.010 * S, 0.012 * S, 0.015 * S, 0.016 * S, 0.017 * S, 0.016 * S, 0.015 * S, 0.012 * S, 0.010 * S], 18, 8, {
            profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0]
        });
        trunk.headPivot.add(markNamedPart(makeMesh('headset_band', bandGeo, matFrame)));
        bandGeo.dispose();

        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const cupPt = evalVinylHeadPoint(L.headH, sgn * 90, -5, 0.022 * S);
            const cupGeo = new THREE.CylinderGeometry(0.044 * S, 0.048 * S, 0.032 * S, 14);
            cupGeo.rotateZ(Math.PI * 0.5);
            const cup = makeMesh(`headset_cup_${side}`, cupGeo, matFrame);
            cup.position.set(cupPt[0], headCy + cupPt[1], cupPt[2]);
            trunk.headPivot.add(cup);
            cupGeo.dispose();

            const ringGeo = new THREE.TorusGeometry(0.036 * S, 0.005 * S, 8, 16);
            ringGeo.rotateY(Math.PI * 0.5);
            const ring = makeMesh(`headset_accent_${side}`, ringGeo, sgn > 0 ? matLed : matMetal, false);
            ring.position.set(cupPt[0] + sgn * 0.016 * S, headCy + cupPt[1], cupPt[2]);
            trunk.headPivot.add(ring);
            ringGeo.dispose();
        }

        const micStart = evalVinylHeadPoint(L.headH, 86, -10, 0.032 * S);
        const micMid = evalVinylHeadPoint(L.headH, 52, -20, 0.036 * S);
        const micEnd = evalVinylHeadPoint(L.headH, 16, -24, 0.034 * S);
        const boomGeo = makeTaperedTube(
            [
                [micStart[0], headCy + micStart[1], micStart[2]],
                [micMid[0], headCy + micMid[1], micMid[2]],
                [micEnd[0], headCy + micEnd[1], micEnd[2]]
            ],
            [0.005 * S, 0.0045 * S, 0.004 * S],
            10,
            6
        );
        trunk.headPivot.add(makeMesh('headset_mic_boom', boomGeo, matMetal));
        boomGeo.dispose();

        const micTipGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
        micTipGeo.scale(1.3, 0.9, 1.0);
        const micTip = makeMesh('headset_mic_tip', micTipGeo, matFrame);
        micTip.position.set(micEnd[0], headCy + micEnd[1], micEnd[2]);
        trunk.headPivot.add(micTip);
        micTipGeo.dispose();
    }

    const sleeveMat = outfitStyle === 'blazer_suit' ? matSuit : matShirt;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, sleeveMat, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: 0.056 * S,
            rJoint: 0.046 * S,
            rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20,
            lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`,
            lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        if (outfitStyle === 'shirt_sleeves') {
            const rollCuffGeo = makeConformedLimbCuff(arm, {
                segment: 'lower',
                yStartFrac: 0.68,
                yEndFrac: 0.96,
                clearance: 0.014 * S,
                flareTop: 0.008 * S,
                flareBot: 0.006 * S
            });
            arm.lowerAttachFrame.add(makeMesh(`sleeve_roll_${side}`, rollCuffGeo, matShirt));
            rollCuffGeo.dispose();
        } else {
            const shirtCuffGeo = makeConformedLimbCuff(arm, {
                segment: 'lower',
                yStartFrac: 0.02,
                yEndFrac: 0.24,
                clearance: 0.012 * S,
                flareTop: 0.006 * S,
                flareBot: 0.005 * S
            });
            arm.lowerAttachFrame.add(makeMesh(`shirt_cuff_${side}`, shirtCuffGeo, matShirt));
            shirtCuffGeo.dispose();

            if (outfitStyle === 'blazer_suit') {
                const jacketCuffGeo = makeConformedLimbCuff(arm, {
                    segment: 'lower',
                    yStartFrac: 0.16,
                    yEndFrac: 0.44,
                    clearance: 0.017 * S,
                    flareTop: 0.007 * S,
                    flareBot: 0.006 * S
                });
                arm.lowerAttachFrame.add(makeMesh(`blazer_cuff_${side}`, jacketCuffGeo, matSuit));
                jacketCuffGeo.dispose();
            }
        }

        if (side === 'l') {
            const watchBandGeo = makeConformedLimbCuff(arm, {
                segment: 'lower',
                yStartFrac: 0.08,
                yEndFrac: 0.20,
                clearance: 0.016 * S,
                flareTop: 0.004 * S,
                flareBot: 0.004 * S
            });
            arm.lowerAttachFrame.add(makeMesh('smartwatch_band', watchBandGeo, matFrame));
            watchBandGeo.dispose();

            const watchCaseGeo = makeRoundedBox(0.018 * S, 0.036 * S, 0.034 * S, 0.006 * S, 2, 2.4);
            const watchCase = markNamedPart(makeMesh('smartwatch_case', watchCaseGeo, matMetal));
            watchCase.position.set(0.056 * S, -L.lowerArmLen * 0.86, 0);
            arm.lowerAttachFrame.add(watchCase);
            watchCaseGeo.dispose();

            mountSurfaceDecal('smartwatch_dial', watchCase, matWatchDecal, [0.026 * S, 0.026 * S], {
                face: '+x',
                shape: 'circle',
                surfaceOffset: 0.0045 * S,
                conformToSurface: 'auto',
                parent: arm.lowerAttachFrame
            });
        }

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
        const leg = makeSkinnedLimb(`leg_${side}`, matTrousers, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: 0.068 * S,
            rJoint: 0.056 * S,
            rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0],
            isLeg: true,
            profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`,
            lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const hemCuffGeo = makeConformedLimbCuff(leg, {
            segment: 'lower',
            yStartFrac: 0.14,
            yEndFrac: 0.30,
            clearance: 0.012 * S,
            flareTop: 0.005 * S,
            flareBot: 0.008 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`trouser_hem_${side}`, hemCuffGeo, matTrousers));
        hemCuffGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather,
            sole: matFrame,
            hardware: matMetal
        }, {
            leg,
            soleH: L.soleH,
            bootH: 0.078 * S,
            hasToeCap: true,
            hasBuckle: false,
            scale: S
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
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.52, 0.04 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_worker_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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