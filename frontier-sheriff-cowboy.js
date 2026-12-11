// Asset: frontier_sheriff_cowboy | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character (#1) | Rig: biped_humanoid | Direction: vinyl_chibi

export const meta = {
    id: 'frontier_sheriff_cowboy',
    name: 'Frontier Sheriff Cowboy',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'cowboy', 'sheriff', 'wild_west', 'ranger', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunset_sheriff', options: ['sunset_sheriff', 'midnight_outlaw', 'prairie_marshall'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'stetson_hat', options: ['stetson_hat', 'cavalry_hat', 'none'] },
        hasBandana: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sunset Sheriff',
            values: { colorway: 'sunset_sheriff', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'stetson_hat', hasBandana: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Deputy',
            values: { colorway: 'prairie_marshall', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'none', hasBandana: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'High Marshal',
            values: { colorway: 'prairie_marshall', accentColor: '#FF9E2C', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'stetson_hat', hasBandana: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Midnight Gunslinger',
            values: { colorway: 'midnight_outlaw', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'cavalry_hat', hasBandana: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Cavalry Scout',
            values: { colorway: 'sunset_sheriff', accentColor: '#FF3B6B', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'cavalry_hat', hasBandana: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['peacemaker_six_shooter', 'mustang_saddle_horse', 'western_saloon_doors', 'sheriff_office_building'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeBonePivot, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunset_sheriff', 'midnight_outlaw', 'prairie_marshall'], 'sunset_sheriff');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['stetson_hat', 'cavalry_hat', 'none'], 'stetson_hat');
    const hasBandana = options.hasBandana !== undefined ? Boolean(options.hasBandana) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, hasBandana, nightMode, scale: S });

    const PALETTES = {
        sunset_sheriff: {
            shirt: '#2F6FD6', vest: '#6E4726', leather: '#5A3A22', chaps: '#9C6B3F',
            hat: '#8C5832', bandana: '#C93B4B', metal: '#D4A24C', steel: '#B8C4D0',
            skin: '#F4C6A8', hair: '#3B2820', blush: '#FF8A80', glow: '#FF9E2C'
        },
        midnight_outlaw: {
            shirt: '#3A414A', vest: '#262A34', leather: '#1F2430', chaps: '#2E333B',
            hat: '#232732', bandana: '#C93B4B', metal: '#B8C4D0', steel: '#7A828E',
            skin: '#EBC0A4', hair: '#262A34', blush: '#FF8A80', glow: '#00E5FF'
        },
        prairie_marshall: {
            shirt: '#FFF6E5', vest: '#5A3A22', leather: '#6E4726', chaps: '#8A5A32',
            hat: '#D8B888', bandana: '#3B8C5A', metal: '#D4A24C', steel: '#B8C4D0',
            skin: '#F4C6A8', hair: '#4A3222', blush: '#FF8A80', glow: '#FF9E2C'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.sunset_sheriff;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        buildWidth,
        pauldronsTier,
        hasHat: headgearStyle !== 'none',
        isCavalryHat: headgearStyle === 'cavalry_hat',
        hasBandana,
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
        hatCrownH: (headgearStyle === 'cavalry_hat' ? 0.135 : 0.165) * S,
        hatBrimR: (headgearStyle === 'cavalry_hat' ? 0.285 : 0.325) * S,
        coatTailW: 0.26 * S * buildWidth,
        coatTailH: 0.25 * S
    });

    const matSkin = makeMat('mat_cowboy_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02, aoMode: 'warm' });
    const matBlush = makeMat('mat_cowboy_blush', 'organic_skin', { color: pal.blush, roughness: 0.48, metalness: 0.02, aoMode: 'warm' });
    const matShirt = makeMat('mat_cowboy_shirt', 'cloth_accent', { color: pal.shirt, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matBandana = makeMat('mat_cowboy_bandana', 'cloth_accent', { color: pal.bandana, roughness: 0.82, metalness: 0.03, microKind: 'cloth_fold' });
    const matVest = makeMat('mat_cowboy_vest', 'primary_surface', { color: pal.vest, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matLeather = makeMat('mat_cowboy_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matChaps = makeMat('mat_cowboy_chaps', 'secondary_trim', { color: pal.chaps, roughness: 0.74, metalness: 0.03, microKind: 'leather' });
    const matHat = makeMat('mat_cowboy_hat', 'primary_surface', { color: pal.hat, roughness: 0.76, metalness: 0.03, microKind: 'leather' });
    const matHair = makeMat('mat_cowboy_hair', 'wood_natural', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matBrass = makeMat('mat_cowboy_brass', 'metal_hardware', { color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matSteel = makeMat('mat_cowboy_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_cowboy_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const starBadgeDecalMat = makeCanvasDecal('mat_cowboy_badge_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#3A2512';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#FFE082';
        ctx.beginPath();
        const points = 6;
        const rOuter = w * 0.34;
        const rInner = w * 0.16;
        for (let i = 0; i < points * 2; i++) {
            const r = i % 2 === 0 ? rOuter : rInner;
            const ang = (i * Math.PI) / points - Math.PI * 0.5;
            const x = cx + Math.cos(ang) * r;
            const y = cy + Math.sin(ang) * r;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#3A2512';
        ctx.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LAW', cx, cy, w * 0.52);
    }, {
        size: 256, clipCircle: true, roughness: 0.26, metalness: 0.52,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunset_sheriff;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cowboy_shirt) matByName.mat_cowboy_shirt.color.set(p.shirt);
        if (matByName.mat_cowboy_bandana) matByName.mat_cowboy_bandana.color.set(p.bandana);
        if (matByName.mat_cowboy_vest) matByName.mat_cowboy_vest.color.set(p.vest);
        if (matByName.mat_cowboy_leather) matByName.mat_cowboy_leather.color.set(p.leather);
        if (matByName.mat_cowboy_chaps) matByName.mat_cowboy_chaps.color.set(p.chaps);
        if (matByName.mat_cowboy_hat) matByName.mat_cowboy_hat.color.set(p.hat);
        if (matByName.mat_cowboy_brass) matByName.mat_cowboy_brass.color.set(p.metal);
        if (matByName.mat_cowboy_steel) matByName.mat_cowboy_steel.color.set(p.steel);
        if (matByName.mat_cowboy_skin) matByName.mat_cowboy_skin.color.set(p.skin);
        if (matByName.mat_cowboy_hair) matByName.mat_cowboy_hair.color.set(p.hair);
        if (matByName.mat_cowboy_glow) {
            matByName.mat_cowboy_glow.color.set(g);
            setDayEmissive(matByName.mat_cowboy_glow, g, 0.28);
            setNightEmissive(matByName.mat_cowboy_glow, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // ---- [1] Pelvis, Duster Coattail & Torso Garments ----
    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth: L.buildWidth,
        chestRx: L.torsoW * 0.5,
        chestRz: L.torsoD * 0.5
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matLeather));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    // Skinned rear duster coattail anchored at rear waist for back-3/4 silhouette & gait motion
    const coattailPivot = makeBonePivot('coattail_pivot', trunk.hipsPivot, [0, 0.048 * S, -(pelvisD * 0.5 + 0.015 * S)], {
        role: 'cloth_chain',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 42], y: [-18, 18], z: [-15, 15] }
    });
    const coattailGeo = makeSubdividedSheet(L.coatTailW, L.coatTailH, 0.014 * S, {
        segX: 12, segY: 10, topWidthRatio: 0.88, bottomWidthRatio: 1.24,
        curveZ: -0.045 * S, wrapCurvX: 1.15 / S, pleatAmp: 0.008 * S, pleatCount: 4, centered: false
    });
    const coattailSkin = bindAutoSkinByAxis('duster_coattail', coattailGeo, matVest, {
        boneCount: 2, bonePrefix: 'coattail', axis: 'y', invert: true, pinRoot: true, parent: coattailPivot
    });
    coattailSkin.mesh.receiveShadow = false;
    markNamedPart(coattailSkin.mesh);
    for (const b of coattailSkin.bones) {
        registerJoint(b, {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'y', 'z'], limitsDeg: { x: [-14, 38], y: [-16, 16], z: [-14, 14] }
        });
    }

    // Rear bedroll & canteen strapped above coattail for rich back-3/4 detail
    const bedrollGeo = makeLatheProfile([
        [0, -0.115 * S], [0.042 * S, -0.115 * S], [0.046 * S, -0.06 * S],
        [0.044 * S, 0], [0.046 * S, 0.06 * S], [0.042 * S, 0.115 * S], [0, 0.115 * S]
    ], 14);
    const bedrollMesh = markNamedPart(makeMesh('back_bedroll', bedrollGeo, matBandana));
    bedrollMesh.rotation.z = -Math.PI * 0.5;
    bedrollMesh.position.set(0, 0.095 * S, -(pelvisD * 0.5 + 0.036 * S));
    trunk.hipsPivot.add(bedrollMesh);
    bedrollGeo.dispose();

    for (const [idx, xOff] of [-0.068 * S, 0.068 * S].entries()) {
        const strapGeo = makeRoundedBox(0.018 * S, 0.098 * S, 0.098 * S, 0.006 * S, 2, 2.2);
        const strapMesh = makeMesh(`bedroll_strap_${idx + 1}`, strapGeo, matLeather);
        strapMesh.position.set(xOff, 0.095 * S, -(pelvisD * 0.5 + 0.036 * S));
        trunk.hipsPivot.add(strapMesh);
        strapGeo.dispose();
    }

    // Inner Western Shirt Torso
    const torsoMesh = markNamedPart(makeMesh('cowboy_shirt_torso', torsoSpec.makeTorsoGeo(), matShirt));
    trunk.torsoPivot.add(torsoMesh);

    // Sculpted Open-Front Leather Sheriff Vest (Shell 1)
    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 34, lapelFlare: 0.016 * S, hemFlare: 0.020 * S
    });
    const vestMesh = markNamedPart(makeMesh('sheriff_vest', vestGeo, matVest));
    trunk.torsoPivot.add(vestMesh);
    vestGeo.dispose();

    // Gunbelt with Silver Horn-Trophy Buckle (Shell 2)
    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, 0.135 * S, {
        overOuterGarment: true, thickness: 0.018 * S
    });
    const beltMesh = markNamedPart(makeMesh('gun_belt', beltGeo, matLeather));
    trunk.torsoPivot.add(beltMesh);
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.088 * S, 0, 0.005 * S);
    const buckleGeo = makeRoundedBox(0.072 * S, 0.054 * S, 0.024 * S, 0.010 * S, 2, 2.5);
    const buckleMesh = markNamedPart(makeMesh('belt_buckle_plate', buckleGeo, matBrass));
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.032 * S, 0.024 * S, 0.016 * S, 0.006 * S, 2, 2.4);
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matGlow, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.008 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    // Asymmetric Diagonal Bandolier Across Chest & Back + Brass Cartridges
    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.shoulderHalfW * 0.72, L.torsoH * 0.92, 0.01 * S],
        [-L.shoulderHalfW * 0.86, 0.11 * S, -0.01 * S],
        { mode: 'cross_chest', clearance: 0.022 * S, strapWidth: 0.038 * S, strapThick: 0.012 * S, inBackMountSpace: false }
    );
    const bandolierMesh = markNamedPart(makeMesh('ammo_bandolier', bandolierGeo, matLeather));
    trunk.torsoPivot.add(bandolierMesh);
    bandolierGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const frac = 0.28 + i * 0.16;
        const bY = L.torsoH * (0.84 - frac * 0.56);
        const bAng = (0.35 - frac * 0.85);
        const cPos = torsoSpec.evalOuterSurfaceAt(bY, bAng, 0.016 * S);
        const bulletGeo = makeLatheProfile([
            [0, -0.018 * S], [0.007 * S, -0.018 * S], [0.007 * S, 0.008 * S],
            [0.004 * S, 0.016 * S], [0, 0.020 * S]
        ], 8);
        const bulletMesh = makeMesh(`bandolier_cartridge_${i + 1}`, bulletGeo, matBrass);
        bulletMesh.position.set(cPos[0], cPos[1], cPos[2]);
        bulletMesh.rotation.set(0.18, bAng, 0.55);
        trunk.torsoPivot.add(bulletMesh);
        bulletGeo.dispose();
    }

    // Sheriff Star Badge Medallion + Surface Decal on Left Chest
    const badgePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0.42, 0.008 * S);
    const badgeBezelGeo = makeLatheProfile([
        [0, -0.008 * S], [0.032 * S, -0.008 * S], [0.034 * S, 0.004 * S],
        [0.030 * S, 0.009 * S], [0, 0.009 * S]
    ], 12);
    const badgeBezel = markNamedPart(makeMesh('sheriff_star_badge', badgeBezelGeo, matBrass));
    badgeBezel.rotation.x = Math.PI * 0.5;
    badgeBezel.rotation.z = -0.22;
    badgeBezel.position.set(badgePos[0], trunk.toUpperTorsoY(badgePos[1]), badgePos[2]);
    trunk.upperTorsoHost.add(badgeBezel);
    badgeBezelGeo.dispose();

    mountSurfaceDecal('sheriff_star_decal', badgeBezel, starBadgeDecalMat, [0.052 * S, 0.052 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    // Asymmetric Right Thigh Holster & Left Belt Satchel Pouch
    const holsterFrame = makeOffsetGroup(trunk.hipsPivot, 'holster_r_offset', {
        rot: [0.08, 0, -0.10],
        pos: [-(pelvisW * 0.5 + 0.016 * S), -0.035 * S, 0.018 * S]
    });
    const holsterGeo = makeRoundedBox(0.054 * S, 0.135 * S, 0.078 * S, 0.016 * S, 2, 2.3, 0.78);
    const holsterMesh = markNamedPart(makeMesh('hip_holster_r_body', holsterGeo, matLeather));
    holsterFrame.add(holsterMesh);
    holsterGeo.dispose();

    const holsterGripGeo = makeRoundedBox(0.036 * S, 0.065 * S, 0.048 * S, 0.012 * S, 2, 2.4);
    const holsterGrip = makeMesh('holstered_revolver_grip', holsterGripGeo, matChaps);
    holsterGrip.position.set(0, 0.072 * S, -0.012 * S);
    holsterGrip.rotation.x = -0.35;
    holsterFrame.add(holsterGrip);
    holsterGripGeo.dispose();

    addSocket('hip_holster_r', trunk.hipsPivot, [-(pelvisW * 0.5 + 0.025 * S), -0.02 * S, 0.02 * S], [0, 0, 0], {
        accepts: ['weapon_ranged', 'weapon_melee', 'tool']
    });

    const pouchFrame = makeOffsetGroup(trunk.hipsPivot, 'belt_pouch_l_offset', {
        rot: [0, 0.16, 0.08],
        pos: [pelvisW * 0.5 + 0.012 * S, 0.025 * S, 0.032 * S]
    });
    const pouchGeo = makeRoundedBox(0.048 * S, 0.076 * S, 0.068 * S, 0.014 * S, 2, 2.4);
    const pouchMesh = markNamedPart(makeMesh('belt_pouch_l_body', pouchGeo, matLeather));
    pouchFrame.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspsGeo = makeRoundedBox(0.022 * S, 0.026 * S, 0.018 * S, 0.005 * S, 2, 2.4);
    const pouchClasp = makeMesh('belt_pouch_l_clasp', pouchClaspsGeo, matBrass);
    pouchClasp.position.set(0.020 * S, 0.012 * S, 0);
    pouchFrame.add(pouchClasp);
    pouchClaspsGeo.dispose();

    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.5 + 0.022 * S, 0.025 * S, 0.032 * S], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'tome']
    });

    // Optional Neck Bandana Scarf (with Skinned Rear Tail)
    if (L.hasBandana) {
        buildHumanoidScarf(torsoSpec, trunk, matBandana, {
            scale: S, side: 'l', tasselMat: matBrass, cowlYFrac: 0.93
        });
    } else {
        const collarGeo = makeLatheProfile([
            [0, -0.018 * S], [0.070 * S, -0.018 * S], [0.076 * S, 0.016 * S],
            [0.064 * S, 0.024 * S], [0, 0.024 * S]
        ], 14);
        const collarMesh = makeMesh('shirt_collar_ring', collarGeo, matShirt);
        collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.008 * S), 0);
        trunk.upperTorsoHost.add(collarMesh);
        collarGeo.dispose();
    }

    // ---- [2] Neck Bridge, Head, Face, Mustache & Cowboy Hat ----
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('cowboy_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye,
            irisColor: glowHex,
            pupilShape: roleProfile.pupilShape,
            highlightStyle: 'anime_dual',
            showLash: false,
            showEyelid: true,
            eyelidColor: pal.skin,
            skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot,
            azimuthDeg: sgn * 22,
            elevationDeg: -4,
            normalOffset: -rEye * 0.22
        });

        const blushGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.010 * S, 0.005 * S, 2, 2.4);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot,
            azimuthDeg: sgn * 30,
            elevationDeg: -14,
            normalOffset: 0.002 * S
        });
        blushGeo.dispose();
    }

    // Sculpted Handlebar Mustache synced with facial morphs
    const stachePt = evalVinylHeadPoint(L.headH, 0, -22, 0.008 * S);
    const stacheY = L.headH * 0.46 + stachePt[1];
    const stacheZ = stachePt[2];
    const stacheGeo = makeTaperedTube([
        [-0.068 * S, stacheY + 0.008 * S, stacheZ - 0.018 * S],
        [-0.034 * S, stacheY - 0.004 * S, stacheZ + 0.006 * S],
        [0, stacheY + 0.004 * S, stacheZ + 0.012 * S],
        [0.034 * S, stacheY - 0.004 * S, stacheZ + 0.006 * S],
        [0.068 * S, stacheY + 0.008 * S, stacheZ - 0.018 * S]
    ], [0.007 * S, 0.016 * S, 0.018 * S, 0.016 * S, 0.007 * S], 14, 8, {
        profile: 'd_trim', normalHint: [0, 0, 1]
    });
    const stacheMesh = markNamedPart(makeMesh('handlebar_mustache', stacheGeo, matHair));
    trunk.headPivot.add(stacheMesh);
    stacheGeo.dispose();

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin, nose: matSkin, lip: matLeather }, {
        headH: L.headH,
        noseStyle: 'chiseled_bridge',
        mouthStyle: 'stoic_line',
        extraFeatureMeshes: [{ mesh: stacheMesh, partRole: 'beard' }]
    });

    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, {
        underHelmet: L.hasHat,
        hasAhoge: !L.hasHat
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    // Sculpted Stetson / Cavalry Hat with Hero Asymmetric Tilt
    if (L.hasHat) {
        const hatOffset = makeOffsetGroup(trunk.headPivot, 'hat_style_offset', {
            rot: [-0.05, 0.04, -0.06],
            pos: [0, L.headH * 0.82, 0]
        });

        // Curved Western Brim via Subdivided & Curved Sheet / Lathe Hybrid
        const brimGeo = makeLatheProfile([
            [0, -0.008 * S],
            [0.16 * S, -0.008 * S],
            [L.hatBrimR * 0.78, 0.006 * S],
            [L.hatBrimR, 0.028 * S],
            [L.hatBrimR * 0.96, 0.040 * S],
            [L.hatBrimR * 0.72, 0.018 * S],
            [0.15 * S, 0.008 * S],
            [0, 0.008 * S]
        ], 24, [1.04, 1.0, 1.12]);
        const brimMesh = markNamedPart(makeMesh('cowboy_hat_brim', brimGeo, matHat));
        hatOffset.add(brimMesh);
        brimGeo.dispose();

        // Pinched Cattleman / Cavalry Crown
        const crownGeo = makeLatheProfile([
            [0, 0],
            [0.168 * S, 0],
            [0.162 * S, L.hatCrownH * 0.48],
            [0.142 * S, L.hatCrownH * 0.88],
            [0.095 * S, L.hatCrownH],
            [0.042 * S, L.hatCrownH * 0.86],
            [0, L.hatCrownH * 0.84]
        ], 20, [0.94, 1.0, 1.08]);
        const crownMesh = markNamedPart(makeMesh('cowboy_hat_crown', crownGeo, matHat));
        hatOffset.add(crownMesh);
        crownGeo.dispose();

        // Hatband & Front Brass Insignia
        const bandGeo = makeLatheProfile([
            [0, 0.004 * S],
            [0.172 * S, 0.004 * S],
            [0.172 * S, 0.032 * S],
            [0, 0.032 * S]
        ], 20, [0.95, 1.0, 1.09]);
        const bandMesh = makeMesh('cowboy_hat_band', bandGeo, matLeather);
        hatOffset.add(bandMesh);
        bandGeo.dispose();

        const hatBadgeGeo = makeRoundedBox(0.056 * S, 0.032 * S, 0.020 * S, 0.006 * S, 2, 2.4);
        const hatBadge = makeMesh('cowboy_hat_emblem', hatBadgeGeo, L.isCavalryHat ? matGlow : matBrass);
        hatBadge.position.set(0, 0.022 * S, 0.186 * S);
        hatOffset.add(hatBadge);
        hatBadgeGeo.dispose();
    }

    // ---- [3] Arms, Fringed Leather Cuffs, Mitten Hands & Pauldrons ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matShirt, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: 0.058 * S,
            rJoint: 0.048 * S,
            rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20,
            lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`,
            lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, {
            clearance: 0.014 * S,
            flareTop: 0.012 * S,
            flareBot: 0.006 * S
        });
        const cuffMesh = markNamedPart(makeMesh(`gauntlet_cuff_${side}`, cuffGeo, matLeather));
        arm.lowerAttachFrame.add(cuffMesh);

        const studGeo = makeRoundedBox(0.016 * S, 0.028 * S, 0.016 * S, 0.004 * S, 2, 2.2);
        const studMesh = makeMesh(`gauntlet_stud_${side}`, studGeo, matBrass);
        studMesh.position.set(sgn * 0.052 * S, -L.lowerArmLen * 0.52, 0);
        arm.lowerAttachFrame.add(studMesh);
        studGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen,
            endRestRot: arm.endRestRot,
            scale: S
        });

        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (L.pauldronsTier >= 2) {
            const pPivot = makeBonePivot(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.035 * S), 0],
                {
                    role: 'pauldron_hinge',
                    kind: 'skinned_bone',
                    order: 'XYZ',
                    axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.125 * S * (0.85 + L.pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.74 }),
                0.12
            );
            const pMesh = markNamedPart(makeMesh(`duster_shoulder_cape_${side}`, pGeo, matVest));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.38);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (L.pauldronsTier === 3) {
                const rivetGeo = makeRoundedBox(0.024 * S, 0.020 * S, 0.024 * S, 0.006 * S, 2, 2.4);
                const rivetMesh = makeMesh(`shoulder_star_stud_${side}`, rivetGeo, matBrass);
                rivetMesh.position.set(sgn * (pW * 0.36), 0.036 * S, 0.012 * S);
                pPivot.add(rivetMesh);
                rivetGeo.dispose();
            }
        }
    }

    // ---- [4] Legs, Leather Chaps, Western Boots & Spinning Heel Spurs ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matChaps, {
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

        // Chaps Outer Trim Cuff on Upper Thigh
        const chapCuffGeo = makeConformedLimbCuff(leg, {
            segment: 'upper',
            yStartFrac: 0.18,
            yEndFrac: 0.85,
            clearance: 0.012 * S,
            flareTop: 0.008 * S,
            flareBot: 0.012 * S
        });
        const chapMesh = markNamedPart(makeMesh(`leather_chaps_${side}`, chapCuffGeo, matLeather));
        leg.upperAttachFrame.add(chapMesh);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        const bootHost = footPivot ?? leg.lowerAttachFrame;
        buildStylizedBoot(side, bootHost, {
            leather: matLeather,
            sole: matHair,
            hardware: matBrass
        }, {
            leg,
            soleH: L.soleH,
            scale: S,
            hasToeCap: true,
            hasBuckle: true
        });

        // Western Boot Heel Yoke + Star Spur
        const bootBaseY = footPivot ? 0 : -L.lowerLegLen;
        const spurYokeGeo = makeRoundedBox(0.088 * S, 0.018 * S, 0.064 * S, 0.005 * S, 2, 2.2);
        const spurYoke = makeMesh(`boot_spur_yoke_${side}`, spurYokeGeo, matSteel);
        spurYoke.position.set(0, bootBaseY + L.soleH * 1.15, -0.058 * S);
        bootHost.add(spurYoke);
        spurYokeGeo.dispose();

        const spurWheelGeo = makeLatheProfile([
            [0, -0.005 * S],
            [0.022 * S, -0.005 * S],
            [0.026 * S, 0],
            [0.022 * S, 0.005 * S],
            [0, 0.005 * S]
        ], 10);
        const spurWheel = markNamedPart(makeMesh(`boot_spur_rowel_${side}`, spurWheelGeo, matBrass));
        spurWheel.rotation.z = -Math.PI * 0.5;
        spurWheel.position.set(0, bootBaseY + L.soleH * 1.15, -0.092 * S);
        bootHost.add(spurWheel);
        spurWheelGeo.dispose();
    }

    // ---- [5] Universal Sockets & Analytical Colliders ----
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear', 'ammo_quiver'],
        envelope: { buildWidth: L.buildWidth, pauldronsTier: L.pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });

    addAutoCollider(animGroup, { name: 'col_cowboy_body', type: 'capsule', parentNode: animGroup, layer: 'character' });
    addCollider({
        name: 'col_cowboy_head',
        type: 'sphere',
        parentNode: trunk.headPivot,
        center: [0, L.headH * 0.48, 0],
        radius: L.headRx * 1.05,
        layer: 'character'
    });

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