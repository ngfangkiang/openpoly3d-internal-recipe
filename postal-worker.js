// Asset: postal_worker | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Postal Worker — Peaked Cap / Pith Helmet, Crossbody Leather Mail Satchel & Parcels
// Rig: biped_humanoid (11-Joint / standard_15 Hybrid Skinned) | Sockets: hand_l/r, head_top, back_mount, hip_holster_r

export const meta = {
    id: 'postal_worker',
    name: 'Postal Worker',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'postal', 'courier', 'civilian', 'city', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_blue', options: ['classic_blue', 'express_red', 'royal_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        headgearStyle: { type: 'select', group: 'structure', default: 'peaked_cap', options: ['peaked_cap', 'pith_helmet', 'bare_head'] },
        satchelTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'City Carrier', values: { colorway: 'classic_blue', accentColor: '', buildWidth: 1.0, headgearStyle: 'peaked_cap', satchelTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Junior Runner', values: { colorway: 'express_red', accentColor: '', buildWidth: 0.88, headgearStyle: 'bare_head', satchelTier: 1, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Senior Route Chief', values: { colorway: 'royal_gold', accentColor: '', buildWidth: 1.18, headgearStyle: 'pith_helmet', satchelTier: 3, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Express', values: { colorway: 'classic_blue', accentColor: '#00E5FF', buildWidth: 1.0, headgearStyle: 'peaked_cap', satchelTier: 3, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sunny Route', values: { colorway: 'express_red', accentColor: '#FF9E2C', buildWidth: 0.94, headgearStyle: 'pith_helmet', satchelTier: 2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['street_postbox', 'postal_delivery_van', 'cardboard_parcel_stack', 'mail_sorting_counter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeCurvedPatch,
        bakeConvexEdgeHighlight, makeVinylHead, makeHelmetShell, mountPivotAtLocal,
        makeCanvasDecal, mountSurfaceDecal, inferHumanoidRoleProfile, buildHumanoidRigTrunk,
        createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_blue', 'express_red', 'royal_gold'], 'classic_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const headgearStyle = pick(options.headgearStyle, ['peaked_cap', 'pith_helmet', 'bare_head'], 'peaked_cap');
    const satchelTier = clampInt(options.satchelTier, 1, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, headgearStyle, satchelTier, nightMode, scale: S });

    const PALETTES = {
        classic_blue: {
            jacket: '#2B5B9E', shirt: '#DCE9F7', trousers: '#243248', tie: '#C93B4B',
            leather: '#7B4B2A', boot: '#3A281E', metal: '#D4A24C', pith: '#E8DFC8',
            skin: '#F4C6A8', hair: '#3B2820', iris: '#3A6EA5', glow: '#38BDF8',
            kraft: '#C49A6C', sole: '#232730'
        },
        express_red: {
            jacket: '#B8323F', shirt: '#F7F0E2', trousers: '#2E3540', tie: '#243B6B',
            leather: '#5A3A22', boot: '#2C2420', metal: '#C4CFD9', pith: '#ECE3CE',
            skin: '#F0BE9E', hair: '#262A34', iris: '#4B6B4F', glow: '#FF9E2C',
            kraft: '#BA8F60', sole: '#1F232B'
        },
        royal_gold: {
            jacket: '#2B6E5C', shirt: '#FFF5E4', trousers: '#232B3A', tie: '#D4A24C',
            leather: '#8F5A32', boot: '#3F2B1D', metal: '#E2B44F', pith: '#F0E6CE',
            skin: '#F4C6A8', hair: '#4E3122', iris: '#5E4632', glow: '#00E5FF',
            kraft: '#C69D6E', sole: '#242933'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.classic_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        satchelW: (0.14 + satchelTier * 0.025) * S,
        satchelH: (0.20 + satchelTier * 0.022) * S,
        satchelD: (0.24 + satchelTier * 0.028) * S
    });

    const matSkin = makeMat('mat_postal_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_postal_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matJacket = makeMat('mat_postal_jacket', 'primary_surface', { color: pal.jacket, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matShirt = makeMat('mat_postal_shirt', 'cloth_accent', { color: pal.shirt, roughness: 0.82, metalness: 0.01, microKind: 'cloth_fold' });
    const matTrousers = makeMat('mat_postal_trousers', 'secondary_trim', { color: pal.trousers, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matTie = makeMat('mat_postal_tie', 'cloth_accent', { color: pal.tie, roughness: 0.72, metalness: 0.02 });
    const matLeather = makeMat('mat_postal_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matBoot = makeMat('mat_postal_boot', 'secondary_trim', { color: pal.boot, roughness: 0.62, metalness: 0.04, microKind: 'leather' });
    const matSole = makeMat('mat_postal_sole', 'stone_mineral', { color: pal.sole, roughness: 0.90, metalness: 0.02, microKind: 'rubber' });
    const matMetal = makeMat('mat_postal_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matVisor = makeMat('mat_postal_visor', 'secondary_trim', { color: '#1F242E', roughness: 0.14, metalness: 0.16, hdrClearcoat: 0.8 });
    const matPith = makeMat('mat_postal_pith', 'primary_surface', { color: pal.pith, roughness: 0.80, metalness: 0.02, microKind: 'cork' });
    const matHair = makeMat('mat_postal_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matPaper = makeMat('mat_postal_paper', 'cloth_accent', { color: '#FFF7E8', roughness: 0.88, metalness: 0.0 });
    const matKraft = makeMat('mat_postal_kraft', 'wood_natural', { color: pal.kraft, roughness: 0.86, metalness: 0.01, microKind: 'cork' });
    const matGlow = makeMat('mat_postal_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalBadge = makeCanvasDecal('decal_postal_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E3A68';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E2B44F';
        ctx.lineWidth = w * 0.07;
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(w * 0.25, h * 0.36, w * 0.50, h * 0.30);
        ctx.strokeStyle = '#1E3A68';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.moveTo(w * 0.25, h * 0.36);
        ctx.lineTo(w * 0.50, h * 0.54);
        ctx.lineTo(w * 0.75, h * 0.36);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.28 });

    const decalBackLogo = makeCanvasDecal('decal_postal_back', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(255, 246, 229, 0.94)';
        ctx.fillRect(w * 0.08, h * 0.16, w * 0.84, h * 0.12);
        ctx.fillRect(w * 0.08, h * 0.72, w * 0.84, h * 0.12);
        ctx.font = `bold ${Math.round(h * 0.36)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('POSTAL', w * 0.5, h * 0.51, w * 0.82);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.05 });

    const decalEnvelope = makeCanvasDecal('decal_airmail', (ctx, w, h) => {
        ctx.fillStyle = '#FFF8EC';
        ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 8; i++) {
            ctx.fillStyle = i % 2 === 0 ? '#C93B4B' : '#2F6FD6';
            ctx.fillRect(i * (w / 8), 0, w / 10, h * 0.10);
            ctx.fillRect(i * (w / 8), h * 0.90, w / 10, h * 0.10);
        }
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(w * 0.72, h * 0.18, w * 0.18, h * 0.22);
        ctx.fillStyle = '#525964';
        ctx.fillRect(w * 0.16, h * 0.48, w * 0.56, h * 0.06);
        ctx.fillRect(w * 0.16, h * 0.60, w * 0.42, h * 0.06);
    }, { width: 256, height: 160, transparent: false, roughness: 0.82 });

    const decalScanner = makeCanvasDecal('decal_scanner_ui', (ctx, w, h) => {
        ctx.fillStyle = '#0D1F2D';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#38BDF8';
        ctx.fillRect(w * 0.10, h * 0.12, w * 0.80, h * 0.16);
        ctx.fillStyle = '#7CE8FF';
        for (let i = 0; i < 6; i++) {
            ctx.fillRect(w * (0.14 + i * 0.12), h * 0.40, w * (i % 2 === 0 ? 0.05 : 0.08), h * 0.34);
        }
        ctx.font = `bold ${Math.round(h * 0.14)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DELIVERED', w * 0.5, h * 0.86, w * 0.84);
    }, {
        width: 128, height: 160, transparent: false, roughness: 0.14,
        dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.22,
        nightEmissive: '#38BDF8', nightEmissiveIntensity: 1.20, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_postal_jacket) matByName.mat_postal_jacket.color.set(p.jacket);
        if (matByName.mat_postal_shirt) matByName.mat_postal_shirt.color.set(p.shirt);
        if (matByName.mat_postal_trousers) matByName.mat_postal_trousers.color.set(p.trousers);
        if (matByName.mat_postal_tie) matByName.mat_postal_tie.color.set(p.tie);
        if (matByName.mat_postal_leather) matByName.mat_postal_leather.color.set(p.leather);
        if (matByName.mat_postal_boot) matByName.mat_postal_boot.color.set(p.boot);
        if (matByName.mat_postal_metal) matByName.mat_postal_metal.color.set(p.metal);
        if (matByName.mat_postal_pith) matByName.mat_postal_pith.color.set(p.pith);
        if (matByName.mat_postal_glow) {
            matByName.mat_postal_glow.color.set(g);
            setDayEmissive(matByName.mat_postal_glow, g, 0.18);
            setNightEmissive(matByName.mat_postal_glow, g, 1.45);
        }
        if (matByName.decal_scanner_ui) {
            setDayEmissive(matByName.decal_scanner_ui, g, 0.22);
            setNightEmissive(matByName.decal_scanner_ui, g, 1.20);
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

    const torsoMesh = markNamedPart(makeMesh('char_shirt_torso', torsoSpec.makeTorsoGeo(), matShirt));
    trunk.torsoPivot.add(torsoMesh);

    const jacketGeo = makeConformedGarmentShell(torsoSpec, 0.018 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 28, lapelFlare: 0.014 * S, hemFlare: 0.022 * S
    });
    const jacketMesh = markNamedPart(makeMesh('postal_jacket', jacketGeo, matJacket));
    trunk.torsoPivot.add(jacketMesh);
    jacketGeo.dispose();

    const tiePts = [
        [-0.016 * S, 0.0], [0.016 * S, 0.0],
        [0.024 * S, -0.15 * S], [0.0, -0.195 * S], [-0.024 * S, -0.15 * S]
    ];
    const tieGeo = makeBeveledExtrude(tiePts, 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 });
    const tieAnchor = torsoSpec.evalSurfaceAt(L.torsoH * 0.89, 0, 0.010 * S);
    const tieMesh = markNamedPart(makeMesh('postal_tie', tieGeo, matTie));
    tieMesh.position.set(0, tieAnchor[1], tieAnchor[2]);
    trunk.torsoPivot.add(tieMesh);
    tieGeo.dispose();

    const tieKnot = makeMesh('postal_tie_knot', makeRoundedBox(0.036 * S, 0.030 * S, 0.022 * S, 0.008 * S, 2, 2.4), matTie);
    tieKnot.position.set(0, tieAnchor[1] + 0.004 * S, tieAnchor[2] + 0.005 * S);
    trunk.torsoPivot.add(tieKnot);

    const tieClip = makeMesh('postal_tie_clip', makeRoundedBox(0.034 * S, 0.010 * S, 0.010 * S, 0.003 * S, 2, 2.4), matMetal);
    tieClip.position.set(0, tieAnchor[1] - 0.085 * S, tieAnchor[2] + 0.014 * S);
    trunk.torsoPivot.add(tieClip);

    for (const sideSgn of [-1, 1]) {
        const pPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.64, sideSgn * 0.42, 0.003 * S);
        const pocket = makeMesh(`chest_pocket_${sideSgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.068 * S, 0.064 * S, 0.018 * S, 0.006 * S, 2, 2.4), matJacket);
        pocket.position.set(pPos[0], pPos[1], pPos[2]);
        pocket.rotation.y = sideSgn * 0.36;
        trunk.torsoPivot.add(pocket);

        const flap = makeMesh(`chest_pocket_flap_${sideSgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.072 * S, 0.020 * S, 0.022 * S, 0.005 * S, 2, 2.4), matJacket);
        flap.position.set(pPos[0], pPos[1] + 0.024 * S, pPos[2] + 0.003 * S);
        flap.rotation.y = sideSgn * 0.36;
        trunk.torsoPivot.add(flap);

        const pBtn = makeMesh(`chest_pocket_btn_${sideSgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.008 * S, 8), matMetal);
        pBtn.rotation.x = Math.PI * 0.5;
        pBtn.position.set(pPos[0], pPos[1] + 0.022 * S, pPos[2] + 0.014 * S);
        trunk.torsoPivot.add(pBtn);

        if (sideSgn > 0) {
            mountSurfaceDecal('decal_chest_crest', pocket, decalBadge, [0.044 * S, 0.044 * S], {
                face: '+z', shape: 'circle', surfaceOffset: 0.0045
            });
            const badgeLed = makeMesh('chest_status_led', makeRoundedBox(0.020 * S, 0.008 * S, 0.008 * S, 0.003 * S, 2, 2.4), matGlow, false);
            badgeLed.position.set(pPos[0], pPos[1] + 0.042 * S, pPos[2] + 0.004 * S);
            badgeLed.rotation.y = sideSgn * 0.36;
            trunk.torsoPivot.add(badgeLed);
        }
    }

    for (let i = 0; i < 3; i++) {
        const bY = (0.17 + i * 0.075) * S;
        const bPos = torsoSpec.evalOuterSurfaceAt(bY, 0.25, 0.002 * S);
        const btn = makeMesh(`jacket_btn_${i}`, new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.010 * S, 8), matMetal);
        btn.rotation.x = Math.PI * 0.5;
        btn.position.set(bPos[0], bPos[1], bPos[2]);
        trunk.torsoPivot.add(btn);
    }

    const backHiVisPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, Math.PI, 0.003 * S);
    const backStripe = makeMesh('back_hi_vis_stripe', makeRoundedBox(L.torsoW * 0.68, 0.022 * S, 0.012 * S, 0.004 * S, 2, 2.4), matGlow, false);
    backStripe.position.set(0, backHiVisPos[1], backHiVisPos[2]);
    trunk.torsoPivot.add(backStripe);

    mountSurfaceDecal('decal_jacket_back', jacketMesh, decalBackLogo, [L.torsoW * 0.58, 0.095 * S], {
        face: '-z', surfaceOffset: 0.005, offsetUV: [0, 0.02 * S], conformToSurface: 'auto'
    });

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.13 * S, { overOuterGarment: true, thickness: 0.015 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('postal_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.092 * S, 0, 0.003 * S);
    const buckleFrame = makeMesh('belt_buckle_frame', makeRoundedBox(0.058 * S, 0.048 * S, 0.020 * S, 0.007 * S, 2, 2.4), matMetal);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);

    const holsterPos = torsoSpec.evalOuterSurfaceAt(0.092 * S, -Math.PI * 0.48, 0.018 * S);
    const scannerHolster = makeMesh('hip_scanner_holster', makeRoundedBox(0.042 * S, 0.095 * S, 0.068 * S, 0.010 * S, 2, 2.4), matLeather);
    scannerHolster.position.set(holsterPos[0], holsterPos[1] - 0.015 * S, holsterPos[2]);
    trunk.hipsPivot.add(scannerHolster);

    const scannerBody = markNamedPart(makeMesh('handheld_scanner', makeRoundedBox(0.032 * S, 0.115 * S, 0.052 * S, 0.008 * S, 2, 2.4), matVisor));
    scannerBody.position.set(holsterPos[0] - 0.004 * S, holsterPos[1] + 0.028 * S, holsterPos[2]);
    trunk.hipsPivot.add(scannerBody);
    mountSurfaceDecal('decal_scanner_screen', scannerBody, decalScanner, [0.038 * S, 0.052 * S], {
        face: '-x', surfaceOffset: 0.0045, offsetUV: [0, 0.018 * S]
    });

    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [-L.torsoW * 0.36, L.torsoH * 0.93, 0.0],
        [L.torsoW * 0.54, 0.075 * S, 0.0],
        { mode: 'cross_chest', clearance: 0.025 * S, strapWidth: 0.044 * S, strapThick: 0.012 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('satchel_cross_strap', strapGeo, matLeather)));
    strapGeo.dispose();

    const strapPadPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, -0.82, 0.014 * S);
    const strapPad = makeMesh('satchel_shoulder_pad', makeRoundedBox(0.064 * S, 0.030 * S, 0.088 * S, 0.010 * S, 2, 2.4), matBoot);
    strapPad.position.set(strapPadPos[0], strapPadPos[1], strapPadPos[2]);
    strapPad.rotation.z = 0.25;
    trunk.torsoPivot.add(strapPad);

    const satchelPivot = mountPivotAtLocal('satchel_pivot', trunk.hipsPivot, [L.torsoW * 0.54 + 0.032 * S, 0.075 * S, -0.012 * S], {
        role: 'satchel_sway', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-20, 20], z: [-12, 24] }
    });
    const satchelBody = markNamedPart(makeMesh('mail_satchel_body', makeRoundedBox(L.satchelW, L.satchelH, L.satchelD, 0.022 * S, 2, 2.4), matLeather));
    satchelBody.position.set(L.satchelW * 0.42, -L.satchelH * 0.42, 0);
    satchelPivot.add(satchelBody);

    const satchelFlap = makeMesh('mail_satchel_flap', makeRoundedBox(L.satchelW * 1.08, L.satchelH * 0.56, L.satchelD * 1.04, 0.020 * S, 2, 2.4), matBoot);
    satchelFlap.position.set(L.satchelW * 0.48, -L.satchelH * 0.16, 0);
    satchelFlap.rotation.z = -0.10;
    satchelPivot.add(satchelFlap);

    mountSurfaceDecal('decal_satchel_crest', satchelFlap, decalBadge, [0.068 * S, 0.068 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.005, offsetUV: [0, -0.01 * S]
    });

    for (const zSgn of [-1, 1]) {
        const claspStrap = makeMesh(`satchel_clasp_strap_${zSgn > 0 ? 'f' : 'b'}`, makeRoundedBox(0.014 * S, L.satchelH * 0.48, 0.024 * S, 0.004 * S, 2, 2.4), matLeather);
        claspStrap.position.set(L.satchelW * 0.96, -L.satchelH * 0.34, zSgn * L.satchelD * 0.28);
        satchelPivot.add(claspStrap);

        const claspBuckle = makeMesh(`satchel_clasp_buckle_${zSgn > 0 ? 'f' : 'b'}`, makeRoundedBox(0.018 * S, 0.026 * S, 0.030 * S, 0.005 * S, 2, 2.4), matMetal);
        claspBuckle.position.set(L.satchelW * 0.98, -L.satchelH * 0.44, zSgn * L.satchelD * 0.28);
        satchelPivot.add(claspBuckle);

        const dRing = makeMesh(`satchel_dring_${zSgn > 0 ? 'f' : 'b'}`, new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 8, 12), matMetal);
        dRing.rotation.y = Math.PI * 0.5;
        dRing.position.set(L.satchelW * 0.34, 0.005 * S, zSgn * L.satchelD * 0.46);
        satchelPivot.add(dRing);
    }

    const letterCount = satchelTier === 1 ? 2 : 3;
    for (let i = 0; i < letterCount; i++) {
        const letter = makeMesh(`mail_letter_${i}`, makeRoundedBox(0.012 * S, 0.095 * S, 0.145 * S, 0.003 * S, 2, 2.2), matPaper);
        letter.position.set(L.satchelW * (0.28 + i * 0.14), 0.018 * S + (i % 2) * 0.014 * S, (i - (letterCount - 1) * 0.5) * 0.042 * S);
        letter.rotation.set((i - 1) * 0.08, 0.04 * i, -0.14 + i * 0.05);
        satchelPivot.add(letter);
        if (i === 0) {
            mountSurfaceDecal('decal_letter_airmail', letter, decalEnvelope, [0.125 * S, 0.078 * S], {
                face: '+x', surfaceOffset: 0.0035
            });
        }
    }

    if (satchelTier >= 2) {
        const rollGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.026 * S, 0.11 * S], [0.024 * S, 0.22 * S], [0, 0.22 * S]
        ], 12);
        const scrollTube = makeMesh('mail_rolled_tube', rollGeo, matKraft);
        scrollTube.position.set(L.satchelW * 0.40, 0.005 * S, -L.satchelD * 0.34);
        scrollTube.rotation.set(-0.22, 0, -0.18);
        satchelPivot.add(scrollTube);
        rollGeo.dispose();
    }

    if (satchelTier >= 3) {
        const parcelPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.48, Math.PI, 0.085 * S);
        const parcelBox = markNamedPart(makeMesh('back_express_parcel', makeRoundedBox(0.24 * S, 0.20 * S, 0.15 * S, 0.014 * S, 2, 2.4), matKraft));
        parcelBox.position.set(0, trunk.toUpperTorsoY(parcelPos[1]), parcelPos[2]);
        trunk.upperTorsoHost.add(parcelBox);

        const parcelTapeV = makeMesh('parcel_tape_v', makeRoundedBox(0.032 * S, 0.206 * S, 0.156 * S, 0.004 * S, 2, 2.2), matPaper);
        parcelTapeV.position.copy(parcelBox.position);
        trunk.upperTorsoHost.add(parcelTapeV);

        const parcelStrap = makeMesh('parcel_cinch_strap', makeRoundedBox(0.248 * S, 0.028 * S, 0.162 * S, 0.006 * S, 2, 2.2), matLeather);
        parcelStrap.position.set(0, trunk.toUpperTorsoY(parcelPos[1]), parcelPos[2] + 0.006 * S);
        trunk.upperTorsoHost.add(parcelStrap);

        mountSurfaceDecal('decal_parcel_label', parcelBox, decalEnvelope, [0.11 * S, 0.072 * S], {
            face: '-z', surfaceOffset: 0.0045, offsetUV: [0.04 * S, 0.03 * S]
        });
    }

    const neckCollarGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.076 * S, 0.018 * S], [0.072 * S, 0.046 * S], [0.060 * S, 0.046 * S], [0, 0.046 * S]
    ], 16);
    const neckCollar = makeMesh('shirt_collar', neckCollarGeo, matShirt);
    neckCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(neckCollar);
    neckCollarGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pal.iris, highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blush = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.008 * S, 10), matBlush, false);
        blush.rotation.x = Math.PI * 0.5;
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -15, normalOffset: -0.002 * S });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: 'sculpted_cavity'
    });

    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, {
        underHelmet: headgearStyle !== 'bare_head',
        hasAhoge: headgearStyle === 'bare_head'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'peaked_cap') {
        const capBaseGeo = makeHelmetShell(L.headH, {
            style: 'dome_helm', crownExpand: 1.07, sideExpand: 1.06, backExpand: 1.07,
            frontCutRatio: 0.30, sideCutRatio: 0.28, backCutRatio: 0.22, wallThick: 0.015 * S
        });
        const capBase = markNamedPart(makeMesh('postal_cap_band', capBaseGeo, matJacket));
        capBase.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(capBase);
        capBaseGeo.dispose();

        const crownGeo = makeLatheProfile([
            [0, 0], [L.headRx * 0.96, 0], [L.headRx * 1.16, 0.078 * S],
            [L.headRx * 1.08, 0.112 * S], [L.headRx * 0.60, 0.124 * S], [0, 0.126 * S]
        ], 20, [1.0, 1.0, 1.04]);
        const capCrown = markNamedPart(makeMesh('postal_cap_crown', crownGeo, matJacket));
        capCrown.position.set(0, L.headH * 0.78, -0.012 * S);
        capCrown.rotation.x = -0.14;
        trunk.headPivot.add(capCrown);
        crownGeo.dispose();

        const brimPts = [];
        for (let i = 0; i <= 12; i++) {
            const a = -Math.PI * 0.46 + (i / 12) * Math.PI * 0.92;
            brimPts.push([Math.sin(a) * L.headRx * 1.02, Math.cos(a) * L.headRz * 0.96 + 0.062 * S]);
        }
        for (let i = 12; i >= 0; i--) {
            const a = -Math.PI * 0.46 + (i / 12) * Math.PI * 0.92;
            brimPts.push([Math.sin(a) * L.headRx * 0.88, Math.cos(a) * L.headRz * 0.72]);
        }
        const brimGeo = makeBeveledExtrude(brimPts, 0.016 * S, 0.004 * S, { axis: 'y', bevelSegments: 2 });
        const capVisor = markNamedPart(makeMesh('postal_cap_visor', brimGeo, matVisor));
        capVisor.position.set(0, L.headH * 0.74, 0.055 * S);
        capVisor.rotation.x = 0.22;
        trunk.headPivot.add(capVisor);
        brimGeo.dispose();

        const capCord = makeMesh('postal_cap_cord', new THREE.TorusGeometry(L.headRx * 1.05, 0.008 * S, 8, 20, Math.PI), matMetal);
        capCord.position.set(0, L.headH * 0.77, 0.012 * S);
        capCord.rotation.x = Math.PI * 0.5 + 0.08;
        trunk.headPivot.add(capCord);

        const capBadge = makeMesh('postal_cap_emblem', makeRoundedBox(0.064 * S, 0.064 * S, 0.018 * S, 0.008 * S, 2, 2.4), matMetal);
        capBadge.position.set(0, L.headH * 0.85, L.headRz * 1.04);
        capBadge.rotation.x = -0.18;
        trunk.headPivot.add(capBadge);
        mountSurfaceDecal('decal_cap_crest', capBadge, decalBadge, [0.052 * S, 0.052 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });
    } else if (headgearStyle === 'pith_helmet') {
        const pithGeo = makeHelmetShell(L.headH, {
            style: 'hard_hat', crownExpand: 1.12, sideExpand: 1.11, backExpand: 1.12,
            brimWidth: 0.058 * S, crownRidge: 0.010 * S, wallThick: 0.016 * S
        });
        const pithHelm = markNamedPart(makeMesh('postal_pith_helmet', pithGeo, matPith));
        pithHelm.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(pithHelm);
        pithGeo.dispose();

        const pithBand = makeMesh('pith_hatband', new THREE.CylinderGeometry(L.headRx * 1.12, L.headRx * 1.14, 0.032 * S, 20), matLeather);
        pithBand.position.set(0, L.headH * 0.77, 0);
        trunk.headPivot.add(pithBand);

        const pithVent = makeMesh('pith_top_vent', new THREE.CylinderGeometry(0.022 * S, 0.026 * S, 0.020 * S, 12), matMetal);
        pithVent.position.set(0, L.headH * 1.03, 0);
        trunk.headPivot.add(pithVent);

        const pithBadge = makeMesh('pith_front_emblem', makeRoundedBox(0.058 * S, 0.058 * S, 0.016 * S, 0.007 * S, 2, 2.4), matMetal);
        pithBadge.position.set(0, L.headH * 0.84, L.headRz * 1.12);
        pithBadge.rotation.x = -0.22;
        trunk.headPivot.add(pithBadge);
        mountSurfaceDecal('decal_pith_crest', pithBadge, decalBadge, [0.048 * S, 0.048 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });
    } else {
        const pencilGeo = makeLatheProfile([
            [0, 0], [0.006 * S, 0], [0.006 * S, 0.088 * S], [0.002 * S, 0.104 * S], [0, 0.106 * S]
        ], 8);
        const earPencil = makeMesh('ear_pencil', pencilGeo, matMetal);
        earPencil.position.set(L.headRx * 0.98, L.headH * 0.48, -0.02 * S);
        earPencil.rotation.set(Math.PI * 0.44, 0.12, -0.14);
        trunk.headPivot.add(earPencil);
        pencilGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matJacket, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.013 * S, flareTop: 0.006 * S, flareBot: 0.010 * S });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, cuffGeo, matTrousers));
        cuffGeo.dispose();

        if (side === 'l') {
            const watchBand = makeMesh('wrist_watch_band', new THREE.TorusGeometry(0.048 * S, 0.007 * S, 8, 14), matLeather);
            watchBand.rotation.x = Math.PI * 0.5;
            watchBand.position.set(0, -L.lowerArmLen * 0.84, 0);
            arm.lowerAttachFrame.add(watchBand);

            const watchDial = makeMesh('wrist_watch_dial', new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.010 * S, 12), matMetal);
            watchDial.rotation.z = Math.PI * 0.5;
            watchDial.position.set(0.050 * S, -L.lowerArmLen * 0.84, 0.006 * S);
            arm.lowerAttachFrame.add(watchDial);
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['tool', 'weapon_melee', 'weapon_ranged'] : ['tool', 'shield', 'weapon_melee'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        const epaulette = makeMesh(`shoulder_epaulette_${side}`, makeRoundedBox(0.072 * S, 0.014 * S, 0.034 * S, 0.005 * S, 2, 2.4), matTrousers);
        epaulette.position.set(sgn * (L.torsoW * 0.38), trunk.toUpperTorsoY(L.torsoH * 0.94), 0);
        epaulette.rotation.z = -sgn * 0.16;
        trunk.upperTorsoHost.add(epaulette);

        if (satchelTier >= 3) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.032 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 38] } : { z: [-38, 10] }
            });
            const pW = 0.115 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.11 * S, 0.018 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.11 * S), { oval: 0.76 }), 0.10);
            const pMesh = makeMesh(`courier_pad_${side}`, pGeo, matJacket);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.018 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matTrousers, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matBoot, sole: matSole, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['backpack', 'cape_gear', 'wings'],
        envelope: { buildWidth, pauldronsTier: satchelTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_holster_r', trunk.hipsPivot, [-L.torsoW * 0.56, 0.08 * S, 0.02 * S], [0, -Math.PI * 0.5, 0], {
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