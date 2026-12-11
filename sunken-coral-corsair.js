// Asset: sunken_coral_corsair | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi sunken reef pirate with calcareous barnacle armor, branching coral crests, eyepatch & glowing abyssal pearls
// Rig: biped_humanoid (11-joint / 15-joint tiered trunk + articulated barnacle pauldrons + skinned coattail)

export const meta = {
    id: 'sunken_coral_corsair',
    name: 'Sunken Coral Corsair with Barnacle Armor',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'pirate', 'corsair', 'coral', 'barnacle', 'underwater', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'reef_teal', options: ['reef_teal', 'abyssal_crimson', 'bleached_shoal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.90, max: 1.22, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'tricorn', options: ['tricorn', 'coral_crown', 'bare'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Reef Captain', values: { colorway: 'reef_teal', accentColor: '', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'tricorn', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Deck Swabber', values: { colorway: 'reef_teal', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'bare', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Dreadnought Raider', values: { colorway: 'abyssal_crimson', accentColor: '', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'tricorn', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Abyssal Glow', values: { colorway: 'abyssal_crimson', accentColor: '#00E5FF', buildWidth: 1.06, pauldronsTier: 3, headgearStyle: 'coral_crown', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Shoal Sovereign', values: { colorway: 'bleached_shoal', accentColor: '#FF9E2C', buildWidth: 1.00, pauldronsTier: 2, headgearStyle: 'coral_crown', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['coral_cutlass_blade', 'barnacle_buckler_shield', 'sunken_ship_compass', 'abyssal_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        makeVinylHead, makeBonePivot, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, evalVinylHeadPoint,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['reef_teal', 'abyssal_crimson', 'bleached_shoal'], 'reef_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.22, 1.06);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['tricorn', 'coral_crown', 'bare'], 'tricorn');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        reef_teal: { coat: '#24666B', leather: '#4B3424', barnacle: '#C9C2B2', coral: '#E05A47', brass: '#C99A44', skin: '#C7D8CF', hair: '#243138', pearl: '#00E5FF', blush: '#D97B73' },
        abyssal_crimson: { coat: '#6A2738', leather: '#38241C', barnacle: '#B8B0A6', coral: '#D93B5C', brass: '#B8873D', skin: '#BFC6D4', hair: '#28222C', pearl: '#FF4F7B', blush: '#C96A7A' },
        bleached_shoal: { coat: '#3E5E70', leather: '#594534', barnacle: '#DED7C8', coral: '#E6925A', brass: '#D4AE5E', skin: '#D9CFBE', hair: '#333A3E', pearl: '#FFB84D', blush: '#E08C79' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.reef_teal;
    const pearlHex = resolveHex(accentColor, pal.pearl);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.35 * S * buildWidth, torsoD: 0.25 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.046 * S,
        pauldronsTier, hasTricorn: headgearStyle === 'tricorn', hasCoralCrown: headgearStyle === 'coral_crown'
    });

    const matSkin = makeMat('mat_corsair_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matCoat = makeMat('mat_corsair_coat', 'cloth_accent', { color: pal.coat, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_corsair_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBarnacle = makeMat('mat_barnacle_shell', 'stone_mineral', { color: pal.barnacle, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matCoral = makeMat('mat_coral_branch', 'primary_surface', { color: pal.coral, roughness: 0.56, metalness: 0.03, microKind: 'horn_bone' });
    const matBrass = makeMat('mat_corsair_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.32 });
    const matHair = makeMat('mat_corsair_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matBlush = makeMat('mat_corsair_blush', 'organic_skin', { color: pal.blush, roughness: 0.52, metalness: 0.0 });
    const matPearl = makeMat('mat_abyssal_pearl', 'emissive_core', {
        color: pearlHex, roughness: 0.12, metalness: 0.12,
        emissive: pearlHex, emissiveIntensity: nightMode ? 1.40 : 0.28,
        dayEmissive: pearlHex, dayEmissiveIntensity: 0.28, nightEmissive: pearlHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const matCompassDecal = makeCanvasDecal('mat_compass_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#1B2E35';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.05;
        ctx.stroke();
        ctx.fillStyle = '#E8D5A8';
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r * 0.78, cy + Math.sin(ang) * r * 0.78);
            ctx.lineTo(cx + Math.cos(ang + 0.38) * r * 0.22, cy + Math.sin(ang + 0.38) * r * 0.22);
            ctx.lineTo(cx + Math.cos(ang - 0.38) * r * 0.22, cy + Math.sin(ang - 0.38) * r * 0.22);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#00E5FF';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.24, metalness: 0.12, dayEmissive: pearlHex, dayEmissiveIntensity: 0.12, nightEmissive: pearlHex, nightEmissiveIntensity: 0.65, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.reef_teal;
        const g = rHex(applied.accentColor, p.pearl);
        if (matByName.mat_corsair_coat) matByName.mat_corsair_coat.color.set(p.coat);
        if (matByName.mat_corsair_leather) matByName.mat_corsair_leather.color.set(p.leather);
        if (matByName.mat_barnacle_shell) matByName.mat_barnacle_shell.color.set(p.barnacle);
        if (matByName.mat_coral_branch) matByName.mat_coral_branch.color.set(p.coral);
        if (matByName.mat_corsair_brass) matByName.mat_corsair_brass.color.set(p.brass);
        if (matByName.mat_corsair_skin) matByName.mat_corsair_skin.color.set(p.skin);
        if (matByName.mat_corsair_hair) matByName.mat_corsair_hair.color.set(p.hair);
        if (matByName.mat_abyssal_pearl) {
            matByName.mat_abyssal_pearl.color.set(g);
            setDayEmissive(matByName.mat_abyssal_pearl, g, 0.28);
            setNightEmissive(matByName.mat_abyssal_pearl, g, 1.40);
        }
        if (matByName.mat_compass_decal) {
            setDayEmissive(matByName.mat_compass_decal, g, 0.12);
            setNightEmissive(matByName.mat_compass_decal, g, 0.65);
        }
    });

    const makeBarnaclePod = (name, rBase, height) => {
        const geo = makeLatheProfile([
            [0, 0],
            [rBase * 1.04, 0],
            [rBase * 0.94, height * 0.35],
            [rBase * 0.64, height * 0.88],
            [rBase * 0.48, height],
            [rBase * 0.34, height * 0.56],
            [0, height * 0.48]
        ], 10);
        const m = makeMesh(name, geo, matBarnacle);
        geo.dispose();
        return m;
    };

    const addCoralSprig = (parent, namePrefix, origin, dir, len, rBase) => {
        const dx = dir[0];
        const dy = dir[1];
        const dz = dir[2];
        const pts = [
            [origin[0], origin[1], origin[2]],
            [origin[0] + dx * len * 0.45, origin[1] + dy * len * 0.52, origin[2] + dz * len * 0.45],
            [origin[0] + dx * len * 0.95, origin[1] + dy * len, origin[2] + dz * len * 0.90]
        ];
        const geoMain = makeTaperedTube(pts, [rBase, rBase * 0.72, rBase * 0.36], 10, 7, { capEnds: true });
        parent.add(makeMesh(`${namePrefix}_stem`, geoMain, matCoral));
        geoMain.dispose();

        const forkBase = pts[1];
        const forkPts = [
            forkBase,
            [forkBase[0] + (dx >= 0 ? 1 : -1) * len * 0.28, forkBase[1] + len * 0.26, forkBase[2] + dz * len * 0.22],
            [forkBase[0] + (dx >= 0 ? 1 : -1) * len * 0.44, forkBase[1] + len * 0.46, forkBase[2] + dz * len * 0.32]
        ];
        const geoFork = makeTaperedTube(forkPts, [rBase * 0.62, rBase * 0.44, rBase * 0.24], 8, 6, { capEnds: true });
        parent.add(makeMesh(`${namePrefix}_fork`, geoFork, matCoral));
        geoFork.dispose();
    };

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.32);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('corsair_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const coatGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 28, lapelFlare: 0.014 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('corsair_coat', coatGeo, matCoat)));
    coatGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(
        makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.92, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.019 * S }),
        0.10
    );
    const cuirassMesh = markNamedPart(makeMesh('barnacle_cuirass', cuirassGeo, matBarnacle));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('corsair_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.002 * S);
    const buckleGeo = makeRoundedBox(0.064 * S, 0.054 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckle = makeMesh('corsair_belt_buckle', buckleGeo, matBrass);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const rBeltPearl = 0.015 * S;
    const beltPearl = makeMesh('belt_abyssal_pearl', new THREE.SphereGeometry(rBeltPearl, 12, 10), matPearl, false);
    beltPearl.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(beltPearl);

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.06 * S, 1.48, 0.010 * S);
    const pouchGeo = makeRoundedBox(0.052 * S, 0.088 * S, 0.072 * S, 0.014 * S, 2, 2.4);
    const hipPouch = makeMesh('hip_pouch_l', pouchGeo, matLeather);
    hipPouch.position.set(pouchPos[0], pouchPos[1] - 0.01 * S, pouchPos[2]);
    trunk.torsoPivot.add(hipPouch);
    pouchGeo.dispose();

    const pouchClasp = makeMesh('hip_pouch_clasp_l', makeRoundedBox(0.016 * S, 0.022 * S, 0.024 * S, 0.004 * S, 2, 2.4), matBrass);
    pouchClasp.position.set(pouchPos[0] + 0.024 * S, pouchPos[1] + 0.005 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);

    const flaskPos = torsoSpec.evalOuterSurfaceAt(0.06 * S, -1.42, 0.012 * S);
    const flaskGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.032 * S, 0.03 * S], [0.026 * S, 0.072 * S], [0.013 * S, 0.088 * S], [0.016 * S, 0.098 * S], [0, 0.098 * S]], 12);
    const hipFlask = makeMesh('hip_flask_r', flaskGeo, matBrass);
    hipFlask.position.set(flaskPos[0], flaskPos[1] - 0.048 * S, flaskPos[2]);
    hipFlask.rotation.set(0.10, 0, -0.14);
    trunk.torsoPivot.add(hipFlask);
    flaskGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.92, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.18, 0.008 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', inBackMountSpace: false, clearance: 0.012 * S, strapWidth: 0.042 * S, strapThick: 0.012 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('corsair_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const chestBarnacleSpecs = [
        { y: L.torsoH * 0.78, ang: 0.56, r: 0.024 * S, h: 0.026 * S },
        { y: L.torsoH * 0.68, ang: 0.34, r: 0.019 * S, h: 0.021 * S },
        { y: L.torsoH * 0.52, ang: -0.44, r: 0.022 * S, h: 0.024 * S }
    ];
    for (const [idx, cb] of chestBarnacleSpecs.entries()) {
        const pt = torsoSpec.evalOuterSurfaceAt(cb.y, cb.ang, -0.004 * S);
        const pod = makeBarnaclePod(`chest_barnacle_${idx + 1}`, cb.r, cb.h);
        pod.position.set(pt[0], trunk.toUpperTorsoY(pt[1]), pt[2]);
        pod.rotation.set(Math.PI * 0.48 + (rand() - 0.5) * 0.14, 0, -cb.ang * 0.65);
        trunk.upperTorsoHost.add(pod);
    }

    const medPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, -0.36, 0.004 * S);
    const bezelGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.014 * S], [0.031 * S, 0.016 * S], [0, 0.016 * S]], 16);
    const compassBezel = makeMesh('chest_compass_bezel', bezelGeo, matBrass);
    compassBezel.position.set(medPt[0], trunk.toUpperTorsoY(medPt[1]), medPt[2]);
    compassBezel.rotation.set(Math.PI * 0.5, 0, 0.32);
    trunk.upperTorsoHost.add(compassBezel);
    bezelGeo.dispose();
    mountSurfaceDecal('chest_compass_face', compassBezel, matCompassDecal, [0.056 * S, 0.056 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: false
    });

    const backPlatePt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.64, Math.PI, -0.006 * S);
    const backRelicGeo = makeRoundedBox(0.20 * S, 0.22 * S, 0.075 * S, 0.022 * S, 2, 2.4, 0.92);
    const backRelic = markNamedPart(makeMesh('back_barnacle_pack', backRelicGeo, matBarnacle));
    backRelic.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.64), backPlatePt[2] - 0.024 * S);
    trunk.upperTorsoHost.add(backRelic);
    backRelicGeo.dispose();

    const lanternCageGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.048 * S, 0.02 * S], [0.042 * S, 0.08 * S], [0.034 * S, 0.105 * S], [0, 0.112 * S]], 12);
    const lanternCage = makeMesh('back_sea_lantern_cap', lanternCageGeo, matBrass);
    lanternCage.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.56), backPlatePt[2] - 0.068 * S);
    trunk.upperTorsoHost.add(lanternCage);
    lanternCageGeo.dispose();

    const rLanternPearl = 0.028 * S;
    const lanternCore = makeMesh('back_lantern_pearl', new THREE.SphereGeometry(rLanternPearl, 12, 10), matPearl, false);
    lanternCore.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.64), backPlatePt[2] - 0.068 * S);
    trunk.upperTorsoHost.add(lanternCore);

    for (const sgn of [-1, 1]) {
        const bPod = makeBarnaclePod(`back_barnacle_${sgn > 0 ? 'l' : 'r'}`, 0.025 * S, 0.028 * S);
        bPod.position.set(sgn * 0.078 * S, trunk.toUpperTorsoY(L.torsoH * 0.68), backPlatePt[2] - 0.052 * S);
        bPod.rotation.set(-Math.PI * 0.46, 0, sgn * 0.25);
        trunk.upperTorsoHost.add(bPod);

        addCoralSprig(
            trunk.upperTorsoHost,
            `back_coral_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.068 * S, trunk.toUpperTorsoY(L.torsoH * 0.74), backPlatePt[2] - 0.034 * S],
            [sgn * 0.48, 0.85, -0.35],
            0.125 * S,
            0.015 * S
        );
    }

    const coattailPivot = makeBonePivot('coattail_pivot', trunk.hipsPivot, [0, 0.045 * S, -(Math.max(hipSlice.rz, 0.105 * S) + 0.018 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 40], y: [-18, 18], z: [-18, 18] }
    });
    const coattailGeo = makeSubdividedSheet(0.28 * S * buildWidth, 0.32 * S, 0.012 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.88, bottomWidthRatio: 1.24, curveZ: -0.055 * S, wrapCurvX: 1.35, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    const coattailRig = bindAutoSkinByAxis('corsair_coattail', coattailGeo, matCoat, {
        boneCount: 2, bonePrefix: 'coattail', axis: 'y', invert: true, pinRoot: true, parent: coattailPivot
    });
    coattailGeo.dispose();
    if (coattailRig.mesh) {
        markNamedPart(coattailRig.mesh);
        coattailRig.mesh.receiveShadow = false;
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0],
        [0.062 * S, 0],
        [0.095 * S, 0.018 * S],
        [0.088 * S, 0.042 * S],
        [0.064 * S, 0.046 * S],
        [0, 0.040 * S]
    ], 16);
    const collarMesh = makeMesh('corsair_neck_collar', collarGeo, matCoat);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('corsair_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pearlHex, highlightStyle: 'anime_dual', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
        blushGeo.scale(1.3, 0.72, 0.35);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.004 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'broad_veteran', mouthStyle: 'stoic_line'
    });

    const patchCenter = evalVinylHeadPoint(L.headH, -22, -4, 0.014 * S);
    const patchGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.038 * S, 0.010 * S], [0.026 * S, 0.018 * S], [0, 0.020 * S]], 14);
    const eyePatch = markNamedPart(makeMesh('corsair_eyepatch_r', patchGeo, matLeather));
    eyePatch.position.set(patchCenter[0], L.headH * 0.46 + patchCenter[1], patchCenter[2]);
    eyePatch.rotation.set(Math.PI * 0.52, 0, 0.36);
    trunk.headPivot.add(eyePatch);
    patchGeo.dispose();

    const patchBarnacle = makeBarnaclePod('eyepatch_barnacle', 0.013 * S, 0.014 * S);
    patchBarnacle.position.set(patchCenter[0] - 0.014 * S, L.headH * 0.46 + patchCenter[1] + 0.012 * S, patchCenter[2] + 0.010 * S);
    patchBarnacle.rotation.set(Math.PI * 0.5, 0, 0.42);
    trunk.headPivot.add(patchBarnacle);

    const strapPts = [
        evalVinylHeadPoint(L.headH, -22, -4, 0.012 * S),
        evalVinylHeadPoint(L.headH, -60, 8, 0.010 * S),
        evalVinylHeadPoint(L.headH, -118, 16, 0.010 * S),
        evalVinylHeadPoint(L.headH, 180, 14, 0.010 * S),
        evalVinylHeadPoint(L.headH, 118, 14, 0.010 * S),
        evalVinylHeadPoint(L.headH, 48, 28, 0.010 * S),
        evalVinylHeadPoint(L.headH, -22, -4, 0.012 * S)
    ].map((p) => [p[0], L.headH * 0.46 + p[1], p[2]]);
    const patchStrapGeo = makeTaperedTube(strapPts, 0.008 * S, 18, 6, { profile: 'strap', aspect: 0.55, capEnds: true });
    trunk.headPivot.add(makeMesh('eyepatch_strap', patchStrapGeo, matLeather));
    patchStrapGeo.dispose();

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        hasAhoge: false, underHelmet: headgearStyle !== 'bare'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'tricorn') {
        const hatGroup = makeMesh('corsair_tricorn_crown', makeLatheProfile([
            [0, 0],
            [L.headRx * 1.12, 0],
            [L.headRx * 1.16, 0.032 * S],
            [L.headRx * 1.02, 0.115 * S],
            [L.headRx * 0.68, 0.165 * S],
            [0, 0.178 * S]
        ], 18), matLeather);
        hatGroup.position.set(0.008 * S, L.headH * 0.78, -0.010 * S);
        hatGroup.rotation.set(-0.08, 0.06, -0.09);
        markNamedPart(hatGroup);
        trunk.headPivot.add(hatGroup);

        const hatBandGeo = makeLatheProfile([
            [0, 0],
            [L.headRx * 1.19, 0],
            [L.headRx * 1.20, 0.034 * S],
            [L.headRx * 1.15, 0.038 * S],
            [0, 0.038 * S]
        ], 18);
        const hatBand = makeMesh('tricorn_brass_band', hatBandGeo, matBrass);
        hatBand.position.set(0, 0.018 * S, 0);
        hatGroup.add(hatBand);
        hatBandGeo.dispose();

        const brimAngles = [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3];
        for (const [bIdx, ang] of brimAngles.entries()) {
            const brimGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.32 * S, 0.15 * S, 0.018 * S, 2.4 / S, 1.2 / S, { oval: 0.68 }), 0.10);
            const brim = makeMesh(`tricorn_brim_${bIdx + 1}`, brimGeo, matCoat);
            const rBrim = L.headRx * 1.24;
            brim.position.set(Math.sin(ang) * rBrim, 0.062 * S, Math.cos(ang) * rBrim);
            brim.rotation.set(-0.34, ang, 0);
            hatGroup.add(brim);
            brimGeo.dispose();
        }

        const hatBarnacle = makeBarnaclePod('tricorn_barnacle_l', 0.026 * S, 0.030 * S);
        hatBarnacle.position.set(L.headRx * 0.96, 0.085 * S, 0.06 * S);
        hatBarnacle.rotation.set(0.35, 0, -0.68);
        hatGroup.add(hatBarnacle);

        addCoralSprig(hatGroup, 'tricorn_coral_plume', [L.headRx * 0.86, 0.10 * S, 0.02 * S], [0.62, 0.95, -0.20], 0.18 * S, 0.017 * S);
    } else if (headgearStyle === 'coral_crown') {
        const crownRingGeo = makeLatheProfile([
            [0, 0],
            [L.headRx * 1.09, 0],
            [L.headRx * 1.13, 0.026 * S],
            [L.headRx * 1.08, 0.052 * S],
            [0, 0.052 * S]
        ], 20);
        const crownRing = markNamedPart(makeMesh('coral_crown_band', crownRingGeo, matBrass));
        crownRing.position.set(0, L.headH * 0.78, 0);
        crownRing.rotation.set(-0.08, 0, -0.04);
        trunk.headPivot.add(crownRing);
        crownRingGeo.dispose();

        const crownPearl = makeMesh('coral_crown_pearl', new THREE.SphereGeometry(0.022 * S, 12, 10), matPearl, false);
        crownPearl.position.set(0, 0.032 * S, L.headRz * 1.14);
        crownRing.add(crownPearl);

        const antlerAngles = [-1.05, -0.45, 0.0, 0.52, 1.12];
        for (const [cIdx, a] of antlerAngles.entries()) {
            const lenMul = cIdx === 2 ? 1.15 : (cIdx === 1 || cIdx === 3 ? 0.96 : 0.82);
            addCoralSprig(
                crownRing,
                `crown_coral_${cIdx + 1}`,
                [Math.sin(a) * L.headRx * 1.04, 0.042 * S, Math.cos(a) * L.headRz * 1.04],
                [Math.sin(a) * 0.55, 1.0, Math.cos(a) * 0.35],
                0.15 * S * lenMul,
                0.015 * S
            );
        }
    } else {
        const earCuffPt = evalVinylHeadPoint(L.headH, 82, 18, 0.008 * S);
        const hairCoral = makeBarnaclePod('hair_barnacle_pin', 0.019 * S, 0.022 * S);
        hairCoral.position.set(earCuffPt[0], L.headH * 0.46 + earCuffPt[1], earCuffPt[2]);
        hairCoral.rotation.set(0.25, 0, -1.15);
        trunk.headPivot.add(hairCoral);
        addCoralSprig(trunk.headPivot, 'hair_coral_pin', [earCuffPt[0], L.headH * 0.46 + earCuffPt[1], earCuffPt[2]], [0.65, 0.85, -0.15], 0.11 * S, 0.012 * S);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCoat, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.043 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`barnacle_bracer_${side}`, bracerGeo, matBarnacle)));
        bracerGeo.dispose();

        for (let b = 0; b < 2; b++) {
            const fPod = makeBarnaclePod(`forearm_barnacle_${side}_${b + 1}`, (0.018 - b * 0.003) * S, (0.020 - b * 0.003) * S);
            fPod.position.set(sgn * 0.048 * S, -(0.065 + b * 0.055) * S, 0.012 * S * (b === 0 ? 1 : -1));
            fPod.rotation.set(0.12, 0, -sgn * Math.PI * 0.48);
            arm.lowerAttachFrame.add(fPod);
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.13 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.14 * S, 0.024 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.14 * S), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`barnacle_pauldron_${side}`, pGeo, matBarnacle));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRim = makeMesh(`pauldron_brass_trim_${side}`, makeRoundedBox(pW * 0.82, 0.016 * S, 0.024 * S, 0.005 * S, 2, 2.4), matBrass);
            pRim.position.set(sgn * (pW * 0.36), 0.006 * S, 0.048 * S);
            pPivot.add(pRim);

            const pPod1 = makeBarnaclePod(`pauldron_pod_a_${side}`, 0.024 * S, 0.028 * S);
            pPod1.position.set(sgn * (pW * 0.42), 0.048 * S, 0.015 * S);
            pPod1.rotation.set(0.22, 0, -sgn * 0.45);
            pPivot.add(pPod1);

            const pPod2 = makeBarnaclePod(`pauldron_pod_b_${side}`, 0.018 * S, 0.022 * S);
            pPod2.position.set(sgn * (pW * 0.24), 0.052 * S, -0.024 * S);
            pPod2.rotation.set(-0.24, 0, -sgn * 0.32);
            pPivot.add(pPod2);

            if (pauldronsTier >= 3) {
                addCoralSprig(
                    pPivot,
                    `pauldron_coral_${side}`,
                    [sgn * (pW * 0.40), 0.054 * S, -0.008 * S],
                    [sgn * (side === 'l' ? 0.68 : 0.45), 0.92, -0.18],
                    (side === 'l' ? 0.165 : 0.120) * S,
                    0.016 * S
                );
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneePod = makeBarnaclePod(`knee_barnacle_${side}`, 0.024 * S, 0.024 * S);
        kneePod.position.set(0, -0.012 * S, 0.056 * S);
        kneePod.rotation.set(Math.PI * 0.5, 0, 0);
        leg.lowerAttachFrame.add(kneePod);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHair, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.64), -L.torsoD * 0.62], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.hipSpreadX + 0.095 * S, 0.03 * S, -0.02 * S], [0.22, 0, 0.14], {
        accepts: ['weapon_melee']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.hipSpreadX + 0.08 * S, 0.07 * S, 0.05 * S], [0, 0.35, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_corsair_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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