// Asset: sheriff | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Wild West Sheriff with Stetson/Bowler headgear, open leather vest, 6-point brass star badge, bandolier, bandana, duster coattail, holster, and spurred boots.
export const meta = {
    id: 'sheriff',
    name: 'Wild West Sheriff',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'sheriff', 'wild_west', 'lawman', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'frontier_law', options: ['frontier_law', 'dusty_marshal', 'midnight_ranger'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.88, max: 1.18, step: 0.06 },
        headgearStyle: { type: 'select', group: 'structure', default: 'stetson_hat', options: ['stetson_hat', 'marshal_bowler', 'bare_head'] },
        hasBandana: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Frontier Law', values: { colorway: 'frontier_law', accentColor: '', buildWidth: 1.04, headgearStyle: 'stetson_hat', hasBandana: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Off-Duty Deputy', values: { colorway: 'frontier_law', accentColor: '', buildWidth: 0.88, headgearStyle: 'bare_head', hasBandana: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Marshal', values: { colorway: 'dusty_marshal', accentColor: '#FF9E2C', buildWidth: 1.18, headgearStyle: 'stetson_hat', hasBandana: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Midnight Ranger', values: { colorway: 'midnight_ranger', accentColor: '#00E5FF', buildWidth: 1.04, headgearStyle: 'marshal_bowler', hasBandana: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Town Marshal', values: { colorway: 'dusty_marshal', accentColor: '', buildWidth: 0.94, headgearStyle: 'marshal_bowler', hasBandana: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['frontier_six_shooter', 'western_saloon', 'sheriff_jail_office', 'desert_mustang_mount'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeTaperedTube, makeSubdividedSheet, makeCogPoints, bakeConvexEdgeHighlight, makeVinylHead,
        makeBonePivot, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, bindAutoSkinByAxis, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['frontier_law', 'dusty_marshal', 'midnight_ranger'], 'frontier_law');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.04);
    const headgearStyle = pick(options.headgearStyle, ['stetson_hat', 'marshal_bowler', 'bare_head'], 'stetson_hat');
    const hasBandana = options.hasBandana !== undefined ? Boolean(options.hasBandana) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, headgearStyle, hasBandana, nightMode, scale: S });

    const PALETTES = {
        frontier_law: {
            shirt: '#F6EBD8', vest: '#6E4726', denim: '#364A63', leather: '#5A3A22', darkLeather: '#3B2516',
            bandana: '#C93B4B', hat: '#7A5230', brass: '#D4A24C', steel: '#B8C4D0',
            skin: '#F4C6A8', hair: '#3B2820', blush: '#FF8A80', glow: '#FF9E2C', iris: '#4E6E8E'
        },
        dusty_marshal: {
            shirt: '#EDE3D0', vest: '#8A5C38', denim: '#4A433C', leather: '#5E3A20', darkLeather: '#382214',
            bandana: '#2F6FD6', hat: '#C7A97E', brass: '#E2B452', steel: '#A8B3BE',
            skin: '#F0BE9E', hair: '#4E392C', blush: '#FF8A80', glow: '#FF9E2C', iris: '#6B5138'
        },
        midnight_ranger: {
            shirt: '#D8DEE8', vest: '#2E3440', denim: '#252B36', leather: '#332A26', darkLeather: '#1F1B1A',
            bandana: '#3B6E8C', hat: '#2A2F3A', brass: '#C9A86A', steel: '#9BA8B8',
            skin: '#EBC0A4', hair: '#262A34', blush: '#F28B82', glow: '#00E5FF', iris: '#00B8D4'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.frontier_law;
    const glowHex = resolveHex(accentColor, pal.glow);
    const bandanaHex = resolveHex(accentColor, pal.bandana);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        rEye: 0.065 * 0.42 * S,
        rBadge: 0.036 * S,
        rShell: 0.0085 * S,
        rSpur: 0.020 * S
    });

    const matSkin = makeMat('mat_char_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_char_blush', 'organic_skin', { color: pal.blush, roughness: 0.48, metalness: 0.0 });
    const matShirt = makeMat('mat_char_shirt', 'cloth_accent', { color: pal.shirt, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matVest = makeMat('mat_char_vest', 'primary_surface', { color: pal.vest, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matDenim = makeMat('mat_char_denim', 'secondary_trim', { color: pal.denim, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_char_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.05, microKind: 'leather' });
    const matDarkLeather = makeMat('mat_char_dark_leather', 'secondary_trim', { color: pal.darkLeather, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matBandana = makeMat('mat_char_bandana', 'cloth_accent', { color: bandanaHex, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matHat = makeMat('mat_char_hat', 'primary_surface', { color: pal.hat, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_char_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matSteel = makeMat('mat_char_steel', 'metal_hardware', { color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92 });
    const matHair = makeMat('mat_char_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matBadgeGlow = makeMat('mat_char_badge_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.20,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const decalBadgeMat = makeCanvasDecal('decal_sheriff_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#E6B956';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#5A3A18';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#3B2512';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SHERIFF', cx, cy + 2, w * 0.72);
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.frontier_law;
        const g = rHex(applied.accentColor, p.glow);
        const b = rHex(applied.accentColor, p.bandana);
        if (matByName.mat_char_shirt) matByName.mat_char_shirt.color.set(p.shirt);
        if (matByName.mat_char_vest) matByName.mat_char_vest.color.set(p.vest);
        if (matByName.mat_char_denim) matByName.mat_char_denim.color.set(p.denim);
        if (matByName.mat_char_leather) matByName.mat_char_leather.color.set(p.leather);
        if (matByName.mat_char_dark_leather) matByName.mat_char_dark_leather.color.set(p.darkLeather);
        if (matByName.mat_char_bandana) matByName.mat_char_bandana.color.set(b);
        if (matByName.mat_char_hat) matByName.mat_char_hat.color.set(p.hat);
        if (matByName.mat_char_brass) matByName.mat_char_brass.color.set(p.brass);
        if (matByName.mat_char_steel) matByName.mat_char_steel.color.set(p.steel);
        if (matByName.mat_char_hair) matByName.mat_char_hair.color.set(p.hair);
        if (matByName.mat_char_badge_glow) {
            matByName.mat_char_badge_glow.color.set(g);
            setDayEmissive(matByName.mat_char_badge_glow, g, 0.18);
            setNightEmissive(matByName.mat_char_badge_glow, g, 1.25);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matDenim);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_shirt_torso', torsoSpec.makeTorsoGeo(), matShirt));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 40, lapelFlare: 0.014 * S, hemFlare: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('sheriff_vest', vestGeo, matVest)));
    vestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.035 * S, 0.125 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('sheriff_gun_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    // Shirt front placket & brass buttons
    for (let i = 0; i < 3; i++) {
        const bY = L.torsoH * (0.36 + i * 0.17);
        const bp = torsoSpec.evalSurfaceAt(bY, 0, 0.008 * S);
        const btn = makeMesh(`shirt_button_${i}`, new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.008 * S, 8), matBrass, false);
        btn.rotation.x = Math.PI * 0.5;
        btn.position.set(bp[0], bp[1], bp[2]);
        trunk.torsoPivot.add(btn);
    }

    // Back waistcoat cinch strap & buckle (back_34 detail)
    const cinchSlice = torsoSpec.evalOuterAtY(L.torsoH * 0.34, 0.004 * S);
    const cinchGeo = makeRoundedBox(cinchSlice.rx * 1.05, 0.026 * S, 0.018 * S, 0.006 * S, 2, 2.4);
    const cinchStrap = makeMesh('vest_back_cinch', cinchGeo, matDarkLeather);
    cinchStrap.position.set(0, L.torsoH * 0.34, cinchSlice.cz - cinchSlice.rz - 0.004 * S);
    trunk.torsoPivot.add(cinchStrap);
    cinchGeo.dispose();
    const cinchBuckle = makeMesh('vest_cinch_buckle', makeRoundedBox(0.032 * S, 0.032 * S, 0.014 * S, 0.004 * S, 2, 2.4), matBrass, false);
    cinchBuckle.position.set(0, L.torsoH * 0.34, cinchSlice.cz - cinchSlice.rz - 0.010 * S);
    trunk.torsoPivot.add(cinchBuckle);

    // Front oversized brass belt buckle + glowing core inlay
    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.08 * S, 0, 0.004 * S);
    const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.022 * S, 0.010 * S, 2, 2.5), 0.14);
    const buckleFrame = markNamedPart(makeMesh('belt_buckle_frame', buckleFrameGeo, matBrass));
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();
    const buckleGem = makeMesh('belt_buckle_inlay', makeRoundedBox(0.026 * S, 0.020 * S, 0.012 * S, 0.005 * S, 2, 2.4), matBadgeGlow, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.008 * S);
    trunk.torsoPivot.add(buckleGem);

    // Rear cartridge belt loops (6 brass ammo shells for back_34 richness)
    for (let i = 0; i < 6; i++) {
        const ang = Math.PI + (i - 2.5) * 0.24;
        const sp = torsoSpec.evalOuterSurfaceAt(0.082 * S, ang, 0.006 * S);
        const shell = makeMesh(`belt_cartridge_${i}`, new THREE.CylinderGeometry(L.rShell, L.rShell, 0.044 * S, 8), matBrass, false);
        shell.position.set(sp[0], sp[1], sp[2]);
        trunk.torsoPivot.add(shell);
        const tip = makeMesh(`belt_cartridge_tip_${i}`, new THREE.CylinderGeometry(L.rShell * 0.65, L.rShell * 0.92, 0.014 * S, 8), matSteel, false);
        tip.position.set(sp[0], sp[1] + 0.026 * S, sp[2]);
        trunk.torsoPivot.add(tip);
    }

    // Asymmetric diagonal leather bandolier (right shoulder to left hip)
    const bandolierStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, -0.78, 0.006 * S);
    const bandolierEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, 1.35, 0.008 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, bandolierStart, bandolierEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.042 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('sheriff_bandolier', bandolierGeo, matDarkLeather)));
    bandolierGeo.dispose();

    // 6-Point Sheriff Star Badge (Hero Asymmetric focal accent on left chest +X)
    const starPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const rad = i % 2 === 0 ? L.rBadge : L.rBadge * 0.48;
        starPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    const badgePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0.42, 0.008 * S);
    const badgeGroup = makeGroup('sheriff_star_badge_grp');
    badgeGroup.position.set(badgePos[0], trunk.toUpperTorsoY(badgePos[1]), badgePos[2]);
    badgeGroup.rotation.set(-0.08, 0.36, 0);
    trunk.upperTorsoHost.add(badgeGroup);
    const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.012 * S, 0.003 * S, { bevelSegments: 2 }), 0.16);
    const starMesh = markNamedPart(makeMesh('sheriff_star_badge', starGeo, matBrass));
    badgeGroup.add(starMesh);
    starGeo.dispose();
    const badgeCore = makeMesh('sheriff_badge_core', new THREE.CylinderGeometry(L.rBadge * 0.34, L.rBadge * 0.36, 0.014 * S, 12), matBadgeGlow, false);
    badgeCore.rotation.x = Math.PI * 0.5;
    badgeCore.position.set(0, 0, 0.003 * S);
    badgeGroup.add(badgeCore);
    mountSurfaceDecal('badge_emblem_decal', starMesh, decalBadgeMat, [L.rBadge * 0.88, L.rBadge * 0.88], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false
    });

    // Asymmetric Right-Hip Quick-Draw Leather Holster (-X) & Left-Hip Brass Canteen (+X)
    const holsterX = -(pelvisW * 0.5 + 0.022 * S);
    const holsterGeo = makeRoundedBox(0.058 * S, 0.155 * S, 0.082 * S, 0.018 * S, 2, 2.4, 0.72);
    const holsterMesh = markNamedPart(makeMesh('quickdraw_holster_r', holsterGeo, matLeather));
    holsterMesh.position.set(holsterX, -0.02 * S, 0.025 * S);
    holsterMesh.rotation.set(0.14, 0, -0.10);
    trunk.hipsPivot.add(holsterMesh);
    holsterGeo.dispose();
    const holsterStrap = makeMesh('holster_brass_stud', new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.016 * S, 8), matBrass, false);
    holsterStrap.rotation.z = Math.PI * 0.5;
    holsterStrap.position.set(holsterX - 0.026 * S, 0.01 * S, 0.028 * S);
    trunk.hipsPivot.add(holsterStrap);

    const canteenX = pelvisW * 0.5 + 0.024 * S;
    const canteenGeo = makeLatheProfile([
        [0, -0.048 * S], [0.036 * S, -0.044 * S], [0.048 * S, -0.016 * S],
        [0.048 * S, 0.016 * S], [0.036 * S, 0.044 * S], [0.014 * S, 0.052 * S],
        [0.016 * S, 0.066 * S], [0, 0.066 * S]
    ], 14, [0.58, 1.0, 1.0]);
    const canteenMesh = markNamedPart(makeMesh('hip_canteen_l', canteenGeo, matBrass));
    canteenMesh.position.set(canteenX, 0.015 * S, -0.02 * S);
    canteenMesh.rotation.set(0, 0, 0.12);
    trunk.hipsPivot.add(canteenMesh);
    canteenGeo.dispose();

    // Skinned Western Duster Coattail (back_34 flowing silhouette anchored cleanly to hipsPivot)
    const dusterPivot = makeBonePivot('duster_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.5 + 0.014 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 42], y: [-18, 18], z: [-18, 18] }
    });
    const dusterGeo = makeSubdividedSheet(pelvisW * 1.04, 0.38 * S, 0.014 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.92, bottomWidthRatio: 1.24,
        curveZ: -0.055 * S, wrapCurvX: 1.35, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    const dusterRig = bindAutoSkinByAxis('sheriff_duster_tail', dusterGeo, matVest, {
        boneCount: 3, bonePrefix: 'duster', axis: 'y', invert: true, pinRoot: true, parent: dusterPivot
    });
    if (dusterRig && dusterRig.mesh) {
        dusterRig.mesh.receiveShadow = false;
        markNamedPart(dusterRig.mesh);
    }
    dusterGeo.dispose();

    // Sculpted Neck Column + Turned Shirt Collar
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.084 * S, 0.016 * S], [0.076 * S, 0.036 * S], [0.056 * S, 0.036 * S], [0, 0.036 * S]
    ], 16);
    const collarMesh = makeMesh('shirt_collar', collarGeo, matShirt);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    // Vinyl Head, Eyes, Blush, Handlebar Mustache & Facial Morphs
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: L.rEye, irisColor: pal.iris, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22 });

        const blushGeo = makeRoundedBox(0.038 * S, 0.018 * S, 0.010 * S, 0.007 * S, 2, 2.5);
        const blushMesh = makeMesh(`blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();
    }

    // Classic Western Handlebar Mustache (synced with facial morphs)
    const mustacheMeshes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stacheGeo = makeTaperedTube([
            [sgn * 0.004 * S, L.headH * 0.295, L.headRz * 0.94],
            [sgn * 0.038 * S, L.headH * 0.290, L.headRz * 0.95],
            [sgn * 0.072 * S, L.headH * 0.268, L.headRz * 0.87],
            [sgn * 0.094 * S, L.headH * 0.286, L.headRz * 0.78]
        ], [0.018 * S, 0.020 * S, 0.014 * S, 0.006 * S], 10, 8, { profile: 'round', capEnds: true });
        const stacheMesh = markNamedPart(makeMesh(`sheriff_mustache_${tag}`, stacheGeo, matHair));
        trunk.headPivot.add(stacheMesh);
        mustacheMeshes.push({ mesh: stacheMesh, partRole: 'beard' });
        stacheGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line',
        extraFeatureMeshes: mustacheMeshes
    });

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        hasAhoge: headgearStyle === 'bare_head',
        underHelmet: headgearStyle !== 'bare_head'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    // Headgear: Stetson Cowboy Hat or Marshal Bowler
    if (headgearStyle === 'stetson_hat') {
        const hatGrp = makeGroup('sheriff_stetson_hat');
        hatGrp.position.set(0, L.headH * 0.80, -0.008 * S);
        hatGrp.rotation.set(-0.06, 0.03, -0.05);
        trunk.headPivot.add(hatGrp);

        const crownGeo = makeLatheProfile([
            [0, -0.015 * S], [0.228 * S, -0.015 * S], [0.224 * S, 0.035 * S],
            [0.200 * S, 0.115 * S], [0.165 * S, 0.175 * S], [0.105 * S, 0.195 * S],
            [0.045 * S, 0.178 * S], [0, 0.172 * S]
        ], 20, [0.96, 1.0, 1.08]);
        hatGrp.add(markNamedPart(makeMesh('stetson_crown', crownGeo, matHat)));
        crownGeo.dispose();

        const brimGeo = makeLatheProfile([
            [0, -0.012 * S], [0.205 * S, -0.012 * S], [0.340 * S, -0.006 * S],
            [0.375 * S, 0.016 * S], [0.365 * S, 0.032 * S], [0.320 * S, 0.014 * S],
            [0.205 * S, 0.012 * S], [0, 0.012 * S]
        ], 24, [1.02, 1.0, 1.10]);
        hatGrp.add(markNamedPart(makeMesh('stetson_brim', brimGeo, matHat)));
        brimGeo.dispose();

        // Curled western saddle-brim edge trim (lifts on ±X sides, dips slightly on ±Z)
        const rimPts = [];
        for (let i = 0; i < 20; i++) {
            const a = (i / 20) * Math.PI * 2;
            const rx = 0.372 * S * 1.02;
            const rz = 0.372 * S * 1.10;
            const curlY = 0.022 * S + Math.cos(a * 2) * 0.026 * S;
            rimPts.push([Math.cos(a) * rx, curlY, Math.sin(a) * rz]);
        }
        const rimGeo = makeTaperedTube(rimPts, 0.011 * S, 24, 8, { closed: true });
        hatGrp.add(makeMesh('stetson_brim_curl', rimGeo, matLeather));
        rimGeo.dispose();

        // Leather hatband + brass conchos
        const bandGeo = makeLatheProfile([
            [0, 0.010 * S], [0.232 * S, 0.010 * S], [0.228 * S, 0.048 * S], [0, 0.048 * S]
        ], 20, [0.97, 1.0, 1.09]);
        hatGrp.add(makeMesh('stetson_hatband', bandGeo, matDarkLeather));
        bandGeo.dispose();

        for (let i = -2; i <= 2; i++) {
            const ang = i * 0.36;
            const concho = makeMesh(`hat_concho_${i + 2}`, new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.010 * S, 10), matBrass, false);
            concho.position.set(Math.sin(ang) * 0.228 * S, 0.030 * S, Math.cos(ang) * 0.252 * S);
            concho.rotation.set(Math.PI * 0.5, 0, -ang);
            hatGrp.add(concho);
        }
    } else if (headgearStyle === 'marshal_bowler') {
        const bowlerGrp = makeGroup('marshal_bowler_hat');
        bowlerGrp.position.set(0, L.headH * 0.81, -0.005 * S);
        bowlerGrp.rotation.set(-0.04, 0, -0.03);
        trunk.headPivot.add(bowlerGrp);

        const domeGeo = makeLatheProfile([
            [0, -0.012 * S], [0.226 * S, -0.012 * S], [0.224 * S, 0.055 * S],
            [0.204 * S, 0.125 * S], [0.148 * S, 0.175 * S], [0.068 * S, 0.195 * S], [0, 0.198 * S]
        ], 20, [0.98, 1.0, 1.04]);
        bowlerGrp.add(markNamedPart(makeMesh('bowler_crown', domeGeo, matHat)));
        domeGeo.dispose();

        const bBrimGeo = makeLatheProfile([
            [0, -0.010 * S], [0.210 * S, -0.010 * S], [0.285 * S, -0.004 * S],
            [0.298 * S, 0.018 * S], [0.280 * S, 0.026 * S], [0.210 * S, 0.010 * S], [0, 0.010 * S]
        ], 22, [1.0, 1.0, 1.06]);
        bowlerGrp.add(markNamedPart(makeMesh('bowler_brim', bBrimGeo, matHat)));
        bBrimGeo.dispose();

        const ribbonGeo = makeLatheProfile([
            [0, 0.008 * S], [0.230 * S, 0.008 * S], [0.228 * S, 0.044 * S], [0, 0.044 * S]
        ], 20, [0.99, 1.0, 1.05]);
        bowlerGrp.add(makeMesh('bowler_ribbon', ribbonGeo, matBandana));
        ribbonGeo.dispose();
    }

    // Skinned Arms, Rolled Sleeve Cuffs, Bracers, Mitten Hands & Hand Sockets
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

        const sleeveRollGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.02, yEndFrac: 0.32, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, sleeveRollGeo, matShirt));
        sleeveRollGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.44, yEndFrac: 0.90, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.005 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`leather_wristband_${side}`, bracerGeo, matLeather));
        bracerGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });
    }

    // Skinned Legs, Western Cowboy Boots & Brass Spurs
    const spurPts = makeCogPoints(6, L.rSpur, L.rSpur * 0.46, 0.45);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matDenim, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        const boot = buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matDarkLeather, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });

        if (boot && boot.group) {
            const spurShank = makeMesh(`boot_spur_shank_${side}`, makeRoundedBox(0.014 * S, 0.014 * S, 0.042 * S, 0.004 * S, 2, 2.4), matBrass, false);
            spurShank.position.set(0, L.soleH * 0.95, -0.072 * S);
            boot.group.add(spurShank);

            const rowelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spurPts, 0.007 * S, 0.002 * S, { axis: 'x', bevelSegments: 1 }), 0.14);
            const rowelMesh = makeMesh(`boot_spur_rowel_${side}`, rowelGeo, matSteel, false);
            rowelMesh.position.set(0, L.soleH * 0.95, -0.098 * S);
            boot.group.add(rowelMesh);
            rowelGeo.dispose();
        }
    }

    // Western Neckerchief / Bandana (skinned tail for back_34 motion)
    if (hasBandana) {
        buildHumanoidScarf(torsoSpec, trunk, matBandana, {
            scale: S, side: 'l', frontDrapeLen: 0.15 * S, frontDrapeWidth: 0.11 * S,
            tailLen: 0.24 * S, tasselMat: matBrass
        });
    }

    // Standard + Role Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: 1, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_holster_r', trunk.hipsPivot, [holsterX - 0.01 * S, 0.02 * S, 0.025 * S], [0.14, 0, 0], {
        accepts: ['weapon_ranged', 'tool']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [canteenX, 0.02 * S, -0.02 * S], [0, 0, 0], {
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