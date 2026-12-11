// Asset: skeleton_merchant | Pack: character_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'skeleton_merchant',
    name: 'Skeleton Merchant',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'npc_vendor'],
    sceneTags: ['character', 'skeleton', 'undead', 'merchant', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_trader', options: ['crypt_trader', 'gilded_relic', 'astral_broker'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'merchant_hood', options: ['merchant_hood', 'tricorn_hat', 'bare_skull'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crypt Trader', values: { colorway: 'crypt_trader', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'merchant_hood', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Bones Peddler', values: { colorway: 'crypt_trader', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'bare_skull', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Gilded Caravan Master', values: { colorway: 'gilded_relic', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'tricorn_hat', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Lantern Soul-Broker', values: { colorway: 'astral_broker', accentColor: '#00E5FF', buildWidth: 0.96, pauldronsTier: 2, headgearStyle: 'merchant_hood', nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tricorn Smuggler', values: { colorway: 'gilded_relic', accentColor: '#FF9E2C', buildWidth: 1.04, pauldronsTier: 1, headgearStyle: 'tricorn_hat', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['merchant_brass_scale', 'cursed_coin_pouch', 'skeleton_lantern_staff', 'dungeon_market_stall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHoodShell, makeFeatherGeo,
        makeStrutBetween, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, snapToSurface,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_trader', 'gilded_relic', 'astral_broker'], 'crypt_trader');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['merchant_hood', 'tricorn_hat', 'bare_skull'], 'merchant_hood');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crypt_trader: { coat: '#6B2737', leather: '#5A3A22', wood: '#6E4726', brass: '#D4A24C', bone: '#EDE3CE', socket: '#232026', glow: '#FF9E2C', scroll: '#F2E5C6' },
        gilded_relic: { coat: '#234B5E', leather: '#4B3220', wood: '#7C512D', brass: '#E8B84B', bone: '#F2E8D5', socket: '#1E222A', glow: '#FFB830', scroll: '#F6ECD4' },
        astral_broker: { coat: '#2D2B4E', leather: '#332C3C', wood: '#4D3B32', brass: '#B8C4D0', bone: '#E4E2EC', socket: '#1A1B26', glow: '#00E5FF', scroll: '#E5ECF4' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crypt_trader;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        packW: 0.26 * S * buildWidth, packH: 0.27 * S, packD: 0.14 * S
    });

    const matBone = makeMat('mat_skel_bone', 'organic_skin', { color: pal.bone, roughness: 0.48, metalness: 0.02, microKind: 'horn_bone' });
    const matSocketDark = makeMat('mat_skel_socket', 'secondary_trim', { color: pal.socket, roughness: 0.88, metalness: 0.02 });
    const matCoat = makeMat('mat_merch_coat', 'cloth_accent', { color: pal.coat, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_merch_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matWood = makeMat('mat_merch_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
    const matBrass = makeMat('mat_merch_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matScroll = makeMat('mat_merch_scroll', 'primary_surface', { color: pal.scroll, roughness: 0.78, metalness: 0.02 });
    const matGlass = makeMat('mat_merch_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.40, depthWrite: false });
    const matSoulGlow = makeMat('mat_merch_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const matGuildSeal = makeCanvasDecal('decal_guild_seal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx.fillStyle = '#3B2814';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.brass;
        ctx.fillRect(cx - w * 0.025, cy - h * 0.22, w * 0.05, h * 0.44);
        ctx.fillRect(cx - w * 0.22, cy - h * 0.10, w * 0.44, h * 0.04);
        ctx.beginPath();
        ctx.arc(cx - w * 0.18, cy + h * 0.06, w * 0.075, 0, Math.PI);
        ctx.arc(cx + w * 0.18, cy + h * 0.06, w * 0.075, 0, Math.PI);
        ctx.fill();
        ctx.font = `bold ${Math.round(w * 0.12)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('GUILD', cx, cy + h * 0.30, w * 0.55);
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_trader;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_merch_coat) matByName.mat_merch_coat.color.set(p.coat);
        if (matByName.mat_merch_leather) matByName.mat_merch_leather.color.set(p.leather);
        if (matByName.mat_merch_wood) matByName.mat_merch_wood.color.set(p.wood);
        if (matByName.mat_merch_brass) matByName.mat_merch_brass.color.set(p.brass);
        if (matByName.mat_skel_bone) matByName.mat_skel_bone.color.set(p.bone);
        if (matByName.mat_skel_socket) matByName.mat_skel_socket.color.set(p.socket);
        if (matByName.mat_merch_scroll) matByName.mat_merch_scroll.color.set(p.scroll);
        if (matByName.mat_merch_glow) {
            matByName.mat_merch_glow.color.set(g);
            setDayEmissive(matByName.mat_merch_glow, g, 0.30);
            setNightEmissive(matByName.mat_merch_glow, g, 1.40);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matCoat);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matSocketDark));
    trunk.torsoPivot.add(torsoMesh);

    const sternumPos = torsoSpec.evalSurfaceAt(L.torsoH * 0.64, 0, 0.004 * S);
    const sternumMesh = makeMesh('sternum_bone', makeRoundedBox(0.032 * S, 0.16 * S, 0.022 * S, 0.008 * S, 2, 2.3), matBone);
    sternumMesh.position.set(sternumPos[0], sternumPos[1], sternumPos[2]);
    trunk.torsoPivot.add(sternumMesh);

    for (let rIdx = 0; rIdx < 3; rIdx++) {
        const ribY = L.torsoH * (0.48 + rIdx * 0.15);
        for (const sgn of [-1, 1]) {
            const p0 = torsoSpec.evalSurfaceAt(ribY + 0.006 * S, sgn * 0.06, 0.006 * S);
            const p1 = torsoSpec.evalSurfaceAt(ribY - 0.004 * S, sgn * 0.36, 0.008 * S);
            const p2 = torsoSpec.evalSurfaceAt(ribY - 0.010 * S, sgn * 0.68, 0.004 * S);
            const ribGeo = makeTaperedTube([p0, p1, p2], [0.011 * S, 0.013 * S, 0.009 * S], 8, 8);
            trunk.torsoPivot.add(makeMesh(`rib_${sgn > 0 ? 'l' : 'r'}_${rIdx}`, ribGeo, matBone));
            ribGeo.dispose();
        }
    }

    const coatGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.94, {
        clearance: 0.015 * S, thickness: 0.018 * S, openFrontDeg: 66, lapelFlare: 0.018 * S, hemFlare: 0.028 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_coat', coatGeo, matCoat)));
    coatGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.13 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(makeMesh('char_belt', beltGeo, matLeather));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 0, 0.004 * S);
    const buckleGeo = makeLatheProfile([
        [0, -0.012 * S], [0.036 * S, -0.012 * S], [0.040 * S, 0.0], [0.036 * S, 0.012 * S], [0, 0.012 * S]
    ], 16);
    const buckleMesh = makeMesh('char_belt_buckle', buckleGeo, matBrass);
    buckleMesh.rotation.x = Math.PI * 0.5;
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();
    mountSurfaceDecal('decal_belt_seal', buckleMesh, matGuildSeal, [0.064 * S, 0.064 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.003 });

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.52, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.78, 0.008 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', inBackMountSpace: false, clearance: 0.020 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('bandolier_strap', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    for (let vIdx = 0; vIdx < 2; vIdx++) {
        const vY = L.torsoH * (0.52 + vIdx * 0.14);
        const vAng = 0.08 - vIdx * 0.24;
        const vPos = torsoSpec.evalOuterSurfaceAt(vY, vAng, 0.024 * S);
        const rVial = 0.014 * S;
        const vialGeo = makeLatheProfile([
            [0, -0.024 * S], [rVial, -0.020 * S], [rVial, 0.006 * S], [rVial * 0.55, 0.016 * S], [rVial * 0.65, 0.024 * S], [0, 0.024 * S]
        ], 10);
        const vialMesh = makeMesh(`bandolier_vial_${vIdx}`, vialGeo, matGlass, false);
        vialMesh.position.set(vPos[0], vPos[1], vPos[2]);
        vialMesh.rotation.z = -0.35;
        trunk.torsoPivot.add(vialMesh);
        vialGeo.dispose();
        const elixirMesh = makeMesh(`bandolier_elixir_${vIdx}`, new THREE.SphereGeometry(rVial * 0.72, 8, 8), matSoulGlow, false);
        elixirMesh.position.set(vPos[0], vPos[1] - 0.006 * S, vPos[2]);
        trunk.torsoPivot.add(elixirMesh);
    }

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.06 * S, 1.32, 0.018 * S);
    const coinPouch = makeMesh('hip_coin_pouch', makeRoundedBox(0.062 * S, 0.072 * S, 0.052 * S, 0.022 * S, 2, 2.4), matLeather);
    coinPouch.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    coinPouch.rotation.z = 0.18;
    trunk.torsoPivot.add(coinPouch);
    const pouchTie = makeMesh('hip_pouch_tie', new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12), matBrass, false);
    pouchTie.position.set(pouchPos[0] - 0.004 * S, pouchPos[1] + 0.032 * S, pouchPos[2]);
    pouchTie.rotation.x = Math.PI * 0.5;
    trunk.torsoPivot.add(pouchTie);

    const keyPos = torsoSpec.evalOuterSurfaceAt(0.05 * S, -1.28, 0.016 * S);
    const keyRing = makeMesh('hip_key_ring', new THREE.TorusGeometry(0.018 * S, 0.004 * S, 6, 12), matBrass, false);
    keyRing.position.set(keyPos[0], keyPos[1], keyPos[2]);
    keyRing.rotation.y = Math.PI * 0.45;
    trunk.torsoPivot.add(keyRing);
    const keyBlade = makeMesh('hip_key_blade', makeRoundedBox(0.010 * S, 0.054 * S, 0.014 * S, 0.003 * S, 2, 2.2), matBrass, false);
    keyBlade.position.set(keyPos[0] - 0.006 * S, keyPos[1] - 0.032 * S, keyPos[2] + 0.004 * S);
    trunk.torsoPivot.add(keyBlade);

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.044 * S, 0.050 * S, 0.12 * S, 10), matBone);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    for (let v = 0; v < 2; v++) {
        const vert = makeMesh(`neck_vertebra_${v}`, new THREE.TorusGeometry(0.048 * S, 0.009 * S, 6, 12), matBone);
        vert.rotation.x = Math.PI * 0.5;
        vert.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.01 * S + v * 0.028 * S), 0);
        trunk.upperTorsoHost.add(vert);
    }

    const collarGeo = makeLatheProfile([
        [0.068 * S, 0], [0.095 * S, 0.010 * S], [0.104 * S, 0.052 * S], [0.088 * S, 0.058 * S], [0.066 * S, 0.016 * S], [0.068 * S, 0]
    ], 16);
    const collarMesh = makeMesh('char_collar', collarGeo, matLeather);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), -0.008 * S);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matBone));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.058 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sockMesh = makeMesh(`eye_socket_${tag}`, new THREE.SphereGeometry(rEye * 1.48, 12, 10), matSocketDark, false);
        sockMesh.scale.set(1.05, 1.0, 0.55);
        snapToSurface(sockMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.36 });

        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: glowHex, scleraColor: '#1A161F',
            pupilShape: 'round', highlightStyle: 'single', showLash: false, showEyelid: false, skinMat: matBone
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.14 });

        const browPt = evalVinylHeadPoint(L.headH, sgn * 22, 14, 0.008 * S);
        const browMesh = makeMesh(`skull_brow_${tag}`, makeRoundedBox(0.072 * S, 0.020 * S, 0.022 * S, 0.007 * S, 2, 2.4), matBone, false);
        browMesh.position.set(browPt[0], headCenterY + browPt[1], browPt[2]);
        browMesh.rotation.set(0, sgn * 0.28, -sgn * 0.12);
        trunk.headPivot.add(browMesh);
    }

    const nosePt = evalVinylHeadPoint(L.headH, 0, -14, 0.003 * S);
    const nasalCavity = makeMesh('nasal_cavity', makeRoundedBox(0.032 * S, 0.044 * S, 0.018 * S, 0.008 * S, 2, 2.2, 0.45), matSocketDark, false);
    nasalCavity.position.set(nosePt[0], headCenterY + nosePt[1], nosePt[2]);
    trunk.headPivot.add(nasalCavity);

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matBone, lip: matSocketDark, oralCavity: matSocketDark, teeth: matBone }, {
        headH: L.headH, noseStyle: 'none', mouthStyle: 'stoic_line'
    });

    for (let t = -2; t <= 2; t++) {
        const tPt = evalVinylHeadPoint(L.headH, t * 8.5, -28, 0.005 * S);
        const tooth = makeMesh(`skull_tooth_${t + 2}`, makeRoundedBox(0.016 * S, 0.028 * S, 0.014 * S, 0.004 * S, 2, 2.2), matBone, false);
        tooth.position.set(tPt[0], headCenterY + tPt[1], tPt[2]);
        tooth.rotation.y = t * 0.14;
        trunk.headPivot.add(tooth);
    }

    if (headgearStyle === 'merchant_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', faceOpenHalfWDeg: 56, faceTopElevDeg: 32,
            browOverhang: 0.048 * S, tailLength: 0.19 * S, tailDroop: 0.08 * S, foldAmp: 0.008 * S
        });
        const hoodMesh = markNamedPart(makeMesh('merchant_hood', hoodGeo, matCoat));
        hoodMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const rimPts = [];
        for (let i = 0; i <= 8; i++) {
            const ang = -1.15 + (2.30 * i) / 8;
            const pt = evalVinylHeadPoint(L.headH, ang * 46, 26 - Math.abs(ang) * 32, 0.032 * S);
            rimPts.push([pt[0], headCenterY + pt[1], pt[2] + 0.018 * S]);
        }
        const hoodTrimGeo = makeTaperedTube(rimPts, 0.010 * S, 14, 8);
        trunk.headPivot.add(makeMesh('hood_brass_trim', hoodTrimGeo, matBrass, false));
        hoodTrimGeo.dispose();

        const charmPt = evalVinylHeadPoint(L.headH, 34, 24, 0.046 * S);
        const hoodCharm = makeMesh('hood_coin_charm', new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.006 * S, 10), matBrass, false);
        hoodCharm.rotation.x = Math.PI * 0.5;
        hoodCharm.position.set(charmPt[0], headCenterY + charmPt[1], charmPt[2] + 0.012 * S);
        trunk.headPivot.add(hoodCharm);
    } else if (headgearStyle === 'tricorn_hat') {
        const hatGroup = new THREE.Group();
        hatGroup.name = 'tricorn_hat_group';
        hatGroup.position.set(0.008 * S, headCenterY + L.headH * 0.36, -0.01 * S);
        hatGroup.rotation.set(-0.08, 0.06, -0.09);
        trunk.headPivot.add(hatGroup);

        const crownGeo = makeLatheProfile([
            [0, 0], [0.185 * S, 0], [0.175 * S, 0.085 * S], [0.135 * S, 0.145 * S], [0, 0.155 * S]
        ], 16);
        hatGroup.add(markNamedPart(makeMesh('tricorn_crown', crownGeo, matCoat)));
        crownGeo.dispose();

        const brimGeo = makeLatheProfile([
            [0.165 * S, 0.002 * S], [0.275 * S, 0.020 * S], [0.282 * S, 0.064 * S], [0.264 * S, 0.066 * S], [0.165 * S, 0.018 * S], [0.165 * S, 0.002 * S]
        ], 18);
        hatGroup.add(makeMesh('tricorn_brim', brimGeo, matCoat));
        brimGeo.dispose();

        const bandGeo = makeLatheProfile([
            [0.182 * S, 0.014 * S], [0.188 * S, 0.014 * S], [0.184 * S, 0.048 * S], [0.178 * S, 0.048 * S], [0.182 * S, 0.014 * S]
        ], 16);
        hatGroup.add(makeMesh('tricorn_band', bandGeo, matLeather));
        bandGeo.dispose();

        const hatBuckle = makeMesh('tricorn_buckle', makeRoundedBox(0.052 * S, 0.042 * S, 0.018 * S, 0.006 * S, 2, 2.3), matBrass, false);
        hatBuckle.position.set(0, 0.032 * S, 0.185 * S);
        hatGroup.add(hatBuckle);

        const plumeGeo = makeFeatherGeo(0.22 * S, 0.058 * S, 0.012 * S, { droop: 0.04 * S, curveX: 0.03 * S, side: 'l', style: 'plume_phoenix' });
        const plumeMesh = makeMesh('tricorn_plume', plumeGeo, matSoulGlow, false);
        plumeMesh.position.set(0.16 * S, 0.045 * S, 0.03 * S);
        plumeMesh.rotation.set(-0.95, 0.55, 0.35);
        hatGroup.add(plumeMesh);
        plumeGeo.dispose();
    } else {
        const monoPt = evalVinylHeadPoint(L.headH, 22, -4, 0.018 * S);
        const rMonocle = rEye * 1.42;
        const monocleRim = makeMesh('skull_monocle_rim', new THREE.TorusGeometry(rMonocle, 0.006 * S, 8, 16), matBrass, false);
        monocleRim.position.set(monoPt[0], headCenterY + monoPt[1], monoPt[2]);
        monocleRim.rotation.y = 0.34;
        trunk.headPivot.add(monocleRim);
        const monocleLens = makeMesh('skull_monocle_lens', new THREE.CylinderGeometry(rMonocle * 0.92, rMonocle * 0.92, 0.004 * S, 14), matGlass, false);
        monocleLens.position.set(monoPt[0], headCenterY + monoPt[1], monoPt[2]);
        monocleLens.rotation.set(Math.PI * 0.5, 0, -0.34);
        trunk.headPivot.add(monocleLens);
    }

    const packCenterY = trunk.toUpperTorsoY(L.torsoH * 0.56);
    const packCenterZ = -(L.torsoD * 0.5 + L.packD * 0.5 + 0.022 * S);
    const packFrame = markNamedPart(makeMesh('merchant_pack_frame', makeRoundedBox(L.packW + 0.024 * S, L.packH + 0.024 * S, 0.030 * S, 0.010 * S, 2, 2.3), matWood));
    packFrame.position.set(0, packCenterY, packCenterZ + L.packD * 0.42);
    trunk.upperTorsoHost.add(packFrame);

    const packBody = markNamedPart(makeMesh('merchant_pack_body', makeRoundedBox(L.packW, L.packH, L.packD, 0.028 * S, 2, 2.4), matLeather));
    packBody.position.set(0, packCenterY, packCenterZ);
    trunk.upperTorsoHost.add(packBody);

    const packFlap = makeMesh('merchant_pack_flap', makeRoundedBox(L.packW * 0.94, 0.088 * S, L.packD * 0.92, 0.018 * S, 2, 2.4), matCoat);
    packFlap.position.set(0, packCenterY + L.packH * 0.34, packCenterZ - 0.012 * S);
    trunk.upperTorsoHost.add(packFlap);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const latch = makeMesh(`pack_latch_${tag}`, makeRoundedBox(0.026 * S, 0.044 * S, 0.016 * S, 0.005 * S, 2, 2.3), matBrass, false);
        latch.position.set(sgn * L.packW * 0.28, packCenterY + L.packH * 0.14, packCenterZ - L.packD * 0.50);
        trunk.upperTorsoHost.add(latch);

        makeStrutBetween(`pack_strap_${tag}`,
            [sgn * L.packW * 0.34, packCenterY + L.packH * 0.34, packCenterZ + L.packD * 0.35],
            [sgn * L.torsoW * 0.36, trunk.toUpperTorsoY(L.torsoH * 0.84), -L.torsoD * 0.32],
            0.014 * S, matLeather, { embed: 0.018 * S, radialSeg: 8, parent: trunk.upperTorsoHost }
        );
    }

    const scrollGeo = makeLatheProfile([
        [0, -0.145 * S], [0.036 * S, -0.145 * S], [0.038 * S, 0], [0.036 * S, 0.145 * S], [0, 0.145 * S]
    ], 12);
    const scrollMesh = makeMesh('pack_scroll_roll', scrollGeo, matScroll);
    scrollMesh.rotation.z = Math.PI * 0.5;
    scrollMesh.position.set(0, packCenterY + L.packH * 0.56, packCenterZ + 0.006 * S);
    trunk.upperTorsoHost.add(scrollMesh);
    scrollGeo.dispose();

    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`pack_scroll_cap_${sgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(0.040 * S, 0.040 * S, 0.022 * S, 12), matBrass, false);
        cap.rotation.z = Math.PI * 0.5;
        cap.position.set(sgn * 0.148 * S, packCenterY + L.packH * 0.56, packCenterZ + 0.006 * S);
        trunk.upperTorsoHost.add(cap);
    }

    const hookPts = [
        [-L.packW * 0.44, packCenterY + L.packH * 0.32, packCenterZ],
        [-L.packW * 0.64, packCenterY + L.packH * 0.52, packCenterZ - 0.035 * S],
        [-L.packW * 0.72, packCenterY + L.packH * 0.42, packCenterZ - 0.045 * S]
    ];
    const hookGeo = makeTaperedTube(hookPts, 0.008 * S, 10, 6);
    trunk.upperTorsoHost.add(makeMesh('pack_lantern_hook', hookGeo, matBrass, false));
    hookGeo.dispose();

    const lanternPivot = mountPivotAtLocal('lantern_pivot', trunk.upperTorsoHost, [-L.packW * 0.72, packCenterY + L.packH * 0.40, packCenterZ - 0.045 * S], {
        role: 'swing_prop', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 25], z: [-25, 25] }
    });
    const rLantern = 0.042 * S;
    const lanternCap = makeMesh('lantern_cap', makeLatheProfile([[0, 0], [rLantern * 1.15, 0], [rLantern * 0.55, 0.036 * S], [0, 0.042 * S]], 10), matBrass);
    lanternCap.position.set(0, -0.038 * S, 0);
    lanternPivot.add(lanternCap);
    const lanternGlass = makeMesh('lantern_glass', new THREE.CylinderGeometry(rLantern * 0.86, rLantern * 0.76, 0.072 * S, 10), matGlass, false);
    lanternGlass.position.set(0, -0.074 * S, 0);
    lanternPivot.add(lanternGlass);
    const lanternFlame = makeMesh('lantern_flame', new THREE.SphereGeometry(rLantern * 0.48, 8, 8), matSoulGlow, false);
    lanternFlame.position.set(0, -0.074 * S, 0);
    lanternPivot.add(lanternFlame);
    const lanternBase = makeMesh('lantern_base', new THREE.CylinderGeometry(rLantern * 0.92, rLantern * 1.05, 0.022 * S, 10), matBrass);
    lanternBase.position.set(0, -0.118 * S, 0);
    lanternPivot.add(lanternBase);

    if (pauldronsTier >= 2) {
        const urnGeo = makeLatheProfile([
            [0, 0], [0.038 * S, 0.004 * S], [0.052 * S, 0.048 * S], [0.032 * S, 0.088 * S], [0.042 * S, 0.104 * S], [0, 0.108 * S]
        ], 12);
        const urnMesh = makeMesh('pack_relic_urn', urnGeo, matBrass);
        urnMesh.position.set(L.packW * 0.44, packCenterY + L.packH * 0.24, packCenterZ - 0.025 * S);
        urnMesh.rotation.z = -0.22;
        trunk.upperTorsoHost.add(urnMesh);
        urnGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCoat, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.036 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        arm.lowerAttachFrame.add(makeMesh(`cuff_${side}`, makeConformedLimbCuff(arm, {
            yStartFrac: 0.18, yEndFrac: 0.88, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.014 * S
        }), matLeather));
        const cuffTrim = makeMesh(`cuff_trim_${side}`, new THREE.TorusGeometry(0.052 * S, 0.007 * S, 6, 12), matBrass, false);
        cuffTrim.rotation.x = Math.PI * 0.5;
        cuffTrim.position.set(0, -L.lowerArmLen * 0.78, 0);
        arm.lowerAttachFrame.add(cuffTrim);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matBone, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.74 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, pauldronsTier === 3 ? matBrass : matLeather);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier === 3) {
                const boss = makeMesh(`pauldron_boss_${side}`, new THREE.SphereGeometry(0.024 * S, 10, 8), matSoulGlow, false);
                boss.position.set(sgn * (pW * 0.42), 0.040 * S, 0.012 * S);
                pPivot.add(boss);
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.066 * S, rJoint: 0.052 * S, rEnd: 0.044 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeCap = makeMesh(`knee_guard_${side}`, makeRoundedBox(0.068 * S, 0.058 * S, 0.030 * S, 0.014 * S, 2, 2.4), matBone);
        kneeCap.position.set(0, -0.018 * S, 0.048 * S);
        leg.lowerAttachFrame.add(kneeCap);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matSocketDark, hardware: matBrass }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.54, 0.04 * S, 0.04 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome', 'prop_small']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [L.shoulderHalfW * 0.85, trunk.toUpperTorsoY(L.shoulderLocalY + 0.08 * S), -0.01 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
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