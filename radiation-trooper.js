// Asset: radiation_trooper | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Style: vinyl_chibi sci-fi hazmat trooper

export const meta = {
    id: 'radiation_trooper',
    name: 'Radiation Trooper',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'hazmat_scrubber'],
    sceneTags: ['character', 'scifi', 'trooper', 'radiation', 'hazmat', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'reactor_cobalt', 'wasteland_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.10, min: 0.94, max: 1.24, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'sealed_eva', options: ['sealed_eva', 'combat_visor', 'rebreather_open'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard Containment',
            values: { colorway: 'hazard_yellow', accentColor: '', buildWidth: 1.10, pauldronsTier: 2, headgearStyle: 'sealed_eva', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Recon Scavenger',
            values: { colorway: 'wasteland_olive', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'rebreather_open', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Reactor Guard',
            values: { colorway: 'reactor_cobalt', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'sealed_eva', nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Cherenkov Night Ops',
            values: { colorway: 'reactor_cobalt', accentColor: '#39FF14', buildWidth: 1.10, pauldronsTier: 2, headgearStyle: 'combat_visor', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wasteland Breacher',
            values: { colorway: 'wasteland_olive', accentColor: '#FF9E2C', buildWidth: 1.04, pauldronsTier: 3, headgearStyle: 'combat_visor', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rad_pulse_carbine', 'hazmat_rebreather_pack', 'geiger_containment_crate', 'decon_airlock_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, makeHelmetShell, makeHelmetVisor,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'reactor_cobalt', 'wasteland_olive'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.24, 1.10);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['sealed_eva', 'combat_visor', 'rebreather_open'], 'sealed_eva');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        hazard_yellow: {
            suit: '#E2A628', under: '#2E343E', armor: '#55606E', metal: '#B8C4D0',
            visor: '#1E3347', skin: '#F2C4A6', hair: '#282C36', core: '#39FF14', stripe: '#22262E'
        },
        reactor_cobalt: {
            suit: '#2E66B8', under: '#232A36', armor: '#8A98AA', metal: '#D4A24C',
            visor: '#12263A', skin: '#EFC0A2', hair: '#262A34', core: '#00E5FF', stripe: '#1C222D'
        },
        wasteland_olive: {
            suit: '#596E4B', under: '#363029', armor: '#6E685D', metal: '#C69A4C',
            visor: '#2B2219', skin: '#E8B898', hair: '#3B2820', core: '#FF9E2C', stripe: '#25211C'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.345 * S * buildWidth,
        torsoD: 0.245 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.375 * S,
        shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.046 * S,
        packW: 0.23 * S * (0.92 + buildWidth * 0.08),
        packH: 0.30 * S,
        packD: 0.125 * S
    });

    const matSuit = makeMat('mat_rad_suit', 'primary_surface', {
        color: pal.suit, roughness: 0.50, metalness: 0.04, microKind: 'rubber', aoBottom: 0.78
    });
    const matUnder = makeMat('mat_rad_under', 'secondary_trim', {
        color: pal.under, roughness: 0.86, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matArmor = makeMat('mat_rad_armor', 'secondary_trim', {
        color: pal.armor, roughness: 0.36, metalness: 0.22, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_rad_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matSkin = makeMat('mat_rad_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.44, metalness: 0.02
    });
    const matHair = makeMat('mat_rad_hair', 'primary_surface', {
        color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72
    });
    const matVisor = makeMat('mat_rad_visor', 'glass_clear', {
        color: pal.visor, roughness: 0.10, metalness: 0.42,
        transparent: true, opacity: headgearStyle === 'sealed_eva' ? 0.78 : 0.86,
        depthWrite: false, side: THREE.FrontSide, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.08
    });
    const matCore = makeMat('mat_rad_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.12,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.28,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 1.15, pulseAmpRange: [0.85, 1.25] });

    const matDialDecal = makeCanvasDecal('mat_rad_geiger_dial', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#182028';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.82, Math.PI * 0.75, Math.PI * 2.25);
        ctx.stroke();
        ctx.fillStyle = coreHex;
        for (let i = 0; i < 3; i++) {
            const a0 = -Math.PI * 0.5 + (i * Math.PI * 2) / 3 - 0.34;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.arc(cx, cy, r * 0.54, a0, a0 + 0.68);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#182028';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.18, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.10, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.18, metalness: 0.10,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matHazardDecal = makeCanvasDecal('mat_rad_hazard_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#E5B228';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#1B2028';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        const cx = w * 0.5;
        const cy = h * 0.42;
        const r = w * 0.26;
        ctx.fillStyle = '#1B2028';
        for (let i = 0; i < 3; i++) {
            const a0 = -Math.PI * 0.5 + (i * Math.PI * 2) / 3 - 0.36;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.arc(cx, cy, r, a0, a0 + 0.72);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#E5B228';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.30, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1B2028';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RAD-07', cx, h * 0.80, w - 48);
    }, { size: 256, roughness: 0.42, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_rad_suit) matByName.mat_rad_suit.color.set(p.suit);
        if (matByName.mat_rad_under) matByName.mat_rad_under.color.set(p.under);
        if (matByName.mat_rad_armor) matByName.mat_rad_armor.color.set(p.armor);
        if (matByName.mat_rad_metal) matByName.mat_rad_metal.color.set(p.metal);
        if (matByName.mat_rad_visor) matByName.mat_rad_visor.color.set(p.visor);
        if (matByName.mat_rad_core) {
            matByName.mat_rad_core.color.set(c);
            setDayEmissive(matByName.mat_rad_core, c, 0.28);
            setNightEmissive(matByName.mat_rad_core, c, 1.45);
        }
        if (matByName.mat_rad_geiger_dial) {
            setDayEmissive(matByName.mat_rad_geiger_dial, c, 0.22);
            setNightEmissive(matByName.mat_rad_geiger_dial, c, 1.15);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.070 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matUnder);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matUnder));
    trunk.torsoPivot.add(torsoMesh);

    const suitGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.95, {
        clearance: 0.013 * S, thickness: 0.015 * S, hemFlare: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('hazmat_jacket', suitGeo, matSuit)));
    suitGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.92, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    }), 0.10);
    const chestCuirass = markNamedPart(makeMesh('chest_cuirass', cuirassGeo, matArmor));
    chestCuirass.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestCuirass);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(makeMesh('utility_belt', beltGeo, matUnder));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.003 * S);
    const buckleGeo = makeRoundedBox(0.064 * S, 0.052 * S, 0.024 * S, 0.008 * S, 2, 2.4);
    const buckleMesh = makeMesh('belt_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const coreAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.70, 0, 0.004 * S);
    const coreBezelGeo = makeLatheProfile([
        [0, -0.016 * S], [0.050 * S, -0.016 * S], [0.052 * S, 0.004 * S],
        [0.044 * S, 0.012 * S], [0, 0.012 * S]
    ], 16);
    coreBezelGeo.rotateX(Math.PI * 0.5);
    const coreBezel = markNamedPart(makeMesh('chest_dosimeter_bezel', coreBezelGeo, matMetal));
    coreBezel.position.set(0, trunk.toUpperTorsoY(coreAnchor[1]), coreAnchor[2]);
    trunk.upperTorsoHost.add(coreBezel);
    coreBezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(coreAnchor[1]), coreAnchor[2] + 0.010 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 10, spinAxis: 'z' }
    });
    const coreDiscGeo = makeLatheProfile([
        [0, -0.004 * S], [0.036 * S, -0.004 * S], [0.036 * S, 0.005 * S], [0, 0.005 * S]
    ], 16);
    coreDiscGeo.rotateX(Math.PI * 0.5);
    const coreDisc = makeMesh('chest_rad_core', coreDiscGeo, matCore, false);
    corePivot.add(coreDisc);
    coreDiscGeo.dispose();
    mountSurfaceDecal('decal_chest_geiger', coreDisc, matDialDecal, [0.064 * S, 0.064 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0035, parent: corePivot
    });

    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.36, L.torsoH * 0.90, -0.015 * S],
        [-L.torsoW * 0.40, 0.11 * S, 0.025 * S],
        { mode: 'cross_chest', clearance: 0.024 * S, strapWidth: 0.042 * S, strapThick: 0.012 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(makeMesh('asymmetric_bandolier', strapGeo, matUnder));
    strapGeo.dispose();

    const chestPouchPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.64, 0.54, 0.012 * S);
    const chestPouchGeo = makeRoundedBox(0.056 * S, 0.072 * S, 0.036 * S, 0.010 * S, 2, 2.4);
    const chestPouch = makeMesh('chest_rad_pouch_l', chestPouchGeo, matArmor);
    chestPouch.position.set(chestPouchPos[0], chestPouchPos[1], chestPouchPos[2]);
    chestPouch.rotation.y = 0.45;
    trunk.torsoPivot.add(chestPouch);
    chestPouchGeo.dispose();

    const hipHolsterPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -1.35, 0.010 * S);
    const hipCaseGeo = makeRoundedBox(0.048 * S, 0.082 * S, 0.062 * S, 0.010 * S, 2, 2.3);
    const hipCase = makeMesh('hip_geiger_case_r', hipCaseGeo, matArmor);
    hipCase.position.set(hipHolsterPos[0], hipHolsterPos[1], hipHolsterPos[2]);
    trunk.torsoPivot.add(hipCase);
    hipCaseGeo.dispose();

    const hipCanPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 1.42, 0.012 * S);
    const hipCanGeo = makeLatheProfile([
        [0, -0.042 * S], [0.024 * S, -0.042 * S], [0.026 * S, 0.030 * S],
        [0.016 * S, 0.042 * S], [0, 0.042 * S]
    ], 12);
    const hipCan = makeMesh('hip_decon_canister_l', hipCanGeo, matMetal);
    hipCan.position.set(hipCanPos[0], hipCanPos[1], hipCanPos[2]);
    trunk.torsoPivot.add(hipCan);
    hipCanGeo.dispose();

    const packCenterZ = -(L.torsoD * 0.5 + L.packD * 0.42);
    const packCenterY = trunk.toUpperTorsoY(L.torsoH * 0.56);
    const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.packW, L.packH, L.packD, 0.022 * S, 2, 2.3), 0.08);
    const packHousing = markNamedPart(makeMesh('rad_scrubber_pack', packGeo, matArmor));
    packHousing.position.set(0, packCenterY, packCenterZ);
    trunk.upperTorsoHost.add(packHousing);
    packGeo.dispose();

    const packGrillGeo = makeRecessedPanel(L.packW * 0.68, L.packH * 0.28, 0.022 * S, 0.014 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' });
    const packGrill = makeMesh('scrubber_vent_grill', packGrillGeo, matUnder);
    packGrill.position.set(0, packCenterY + L.packH * 0.24, packCenterZ - L.packD * 0.5 - 0.004 * S);
    trunk.upperTorsoHost.add(packGrill);
    packGrillGeo.dispose();

    mountSurfaceDecal('decal_pack_hazard', packHousing, matHazardDecal, [L.packW * 0.54, L.packW * 0.54], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [0, -0.045 * S], parent: trunk.upperTorsoHost
    });

    const rCan = 0.036 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cx = sgn * (L.packW * 0.5 + rCan * 0.62);
        const canGeo = makeLatheProfile([
            [0, -0.115 * S], [rCan * 0.88, -0.115 * S], [rCan, -0.095 * S],
            [rCan, 0.095 * S], [rCan * 0.86, 0.115 * S], [0, 0.115 * S]
        ], 14);
        const canMesh = makeMesh(`isotope_canister_${side}`, canGeo, matMetal);
        canMesh.position.set(cx, packCenterY, packCenterZ + 0.006 * S);
        trunk.upperTorsoHost.add(canMesh);
        canGeo.dispose();

        const glowBandGeo = makeLatheProfile([
            [0, -0.028 * S], [rCan * 1.08, -0.028 * S], [rCan * 1.08, 0.028 * S], [0, 0.028 * S]
        ], 14);
        const glowBand = makeMesh(`isotope_glow_${side}`, glowBandGeo, matCore, false);
        glowBand.position.set(cx, packCenterY + 0.018 * S, packCenterZ + 0.006 * S);
        trunk.upperTorsoHost.add(glowBand);
        glowBandGeo.dispose();

        const hoseGeo = makeTaperedTube([
            [cx, packCenterY + 0.105 * S, packCenterZ + 0.006 * S],
            [sgn * (L.packW * 0.42), packCenterY + 0.165 * S, packCenterZ + 0.035 * S],
            [sgn * (0.072 * S), trunk.toUpperTorsoY(L.torsoH - 0.015 * S), -0.035 * S]
        ], [0.015 * S, 0.014 * S, 0.013 * S], 12, 8);
        trunk.upperTorsoHost.add(makeMesh(`scrubber_hose_${side}`, hoseGeo, matUnder));
        hoseGeo.dispose();

        const tPivot = mountPivotAtLocal(`thruster_${side}_pivot`, trunk.upperTorsoHost, [
            sgn * (L.packW * 0.30), packCenterY - L.packH * 0.46, packCenterZ - 0.012 * S
        ], { role: 'vent_thruster', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 25] } });
        const nozGeo = makeLatheProfile([
            [0, 0.018 * S], [0.024 * S, 0.018 * S], [0.032 * S, -0.042 * S], [0.024 * S, -0.048 * S], [0, -0.048 * S]
        ], 12);
        tPivot.add(makeMesh(`thruster_nozzle_${side}`, nozGeo, matMetal));
        nozGeo.dispose();
        if (side === 'l') {
            addSocket('thruster_fx', tPivot, [0, -0.052 * S, 0], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });
        }
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12), matUnder);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.014 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, -0.018 * S], [0.088 * S, -0.018 * S], [0.094 * S, 0.008 * S],
        [0.082 * S, 0.022 * S], [0, 0.022 * S]
    ], 18);
    const collarRing = makeMesh('hazmat_neck_seal', collarGeo, matMetal);
    collarRing.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.006 * S), 0);
    trunk.upperTorsoHost.add(collarRing);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: coreHex, showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matSkin, vocoderFrame: matMetal, vocoderGlow: matCore
    }, {
        headH: L.headH,
        noseStyle: headgearStyle === 'rebreather_open' ? 'chiseled_bridge' : roleProfile.noseStyle,
        mouthStyle: 'visor_vocoder',
        accentColor: coreHex
    });

    const headCenterY = L.headH * 0.46;
    if (headgearStyle === 'sealed_eva') {
        const helmCfg = {
            style: 'eva_helmet', expand: 1.12, crownExpand: 1.14, sideExpand: 1.12, backExpand: 1.13,
            wallThick: 0.018 * S, faceOpenHalfWDeg: 56, faceTopElevDeg: 38, faceBotElevDeg: -30
        };
        const helmMesh = markNamedPart(makeMesh('hazmat_eva_helmet', makeHelmetShell(L.headH, helmCfg), matSuit));
        helmMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(helmMesh);

        const visorMesh = markNamedPart(makeMesh('hazmat_eva_visor', makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'eva_dome' }), matVisor));
        visorMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(visorMesh);
    } else if (headgearStyle === 'combat_visor') {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hair.group);

        const helmCfg = {
            style: 'combat_helm', expand: 1.10, crownExpand: 1.12, sideExpand: 1.10, backExpand: 1.12,
            wallThick: 0.016 * S, faceOpenHalfWDeg: 54, faceTopElevDeg: 34, faceBotElevDeg: -20, chinGuard: true
        };
        const helmMesh = markNamedPart(makeMesh('hazmat_combat_helmet', makeHelmetShell(L.headH, helmCfg), matArmor));
        helmMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(helmMesh);

        const visorMesh = markNamedPart(makeMesh('hazmat_tactical_visor', makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'tactical_armored' }), matVisor));
        visorMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(visorMesh);
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hair.group);

        const helmCfg = {
            style: 'open_face', expand: 1.08, crownExpand: 1.10, sideExpand: 1.09, backExpand: 1.10,
            wallThick: 0.015 * S, faceOpenHalfWDeg: 62, faceTopElevDeg: 34, faceBotElevDeg: -34
        };
        const helmMesh = markNamedPart(makeMesh('hazmat_open_helmet', makeHelmetShell(L.headH, helmCfg), matSuit));
        helmMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(helmMesh);

        const maskPt = evalVinylHeadPoint(L.headH, 0, -28, 0.018 * S);
        const maskGeo = makeRoundedBox(0.115 * S, 0.072 * S, 0.068 * S, 0.020 * S, 2, 2.4);
        const maskMesh = markNamedPart(makeMesh('rebreather_snout', maskGeo, matArmor));
        maskMesh.position.set(maskPt[0], headCenterY + maskPt[1], maskPt[2]);
        trunk.headPivot.add(maskMesh);
        maskGeo.dispose();
    }

    for (const sgn of [-1, 1]) {
        const fPt = evalVinylHeadPoint(L.headH, sgn * 56, -26, 0.026 * S);
        const filterGeo = makeLatheProfile([
            [0, -0.020 * S], [0.036 * S, -0.020 * S], [0.038 * S, 0.016 * S],
            [0.030 * S, 0.024 * S], [0, 0.024 * S]
        ], 12);
        filterGeo.rotateX(Math.PI * 0.5);
        const filterPod = makeMesh(`respirator_filter_${sgn > 0 ? 'l' : 'r'}`, filterGeo, matMetal);
        filterPod.position.set(fPt[0], headCenterY + fPt[1], fPt[2]);
        filterPod.rotation.y = sgn * 0.72;
        trunk.headPivot.add(filterPod);
        filterGeo.dispose();
    }

    const beaconPt = evalVinylHeadPoint(L.headH, 0, 74, 0.028 * S);
    const beaconBaseGeo = makeRoundedBox(0.068 * S, 0.028 * S, 0.054 * S, 0.008 * S, 2, 2.3);
    const beaconBase = makeMesh('helmet_beacon_housing', beaconBaseGeo, matArmor);
    beaconBase.position.set(beaconPt[0], headCenterY + beaconPt[1], beaconPt[2]);
    trunk.headPivot.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconLensGeo = makeRoundedBox(0.044 * S, 0.016 * S, 0.020 * S, 0.005 * S, 2, 2.2);
    const beaconLens = makeMesh('helmet_beacon_led', beaconLensGeo, matCore, false);
    beaconLens.position.set(beaconPt[0], headCenterY + beaconPt[1] + 0.004 * S, beaconPt[2] + 0.024 * S);
    trunk.headPivot.add(beaconLens);
    beaconLensGeo.dispose();

    const antBasePt = evalVinylHeadPoint(L.headH, -88, 10, 0.024 * S);
    const antPodGeo = makeRoundedBox(0.034 * S, 0.064 * S, 0.056 * S, 0.010 * S, 2, 2.4);
    const antPod = makeMesh('helmet_comms_pod_r', antPodGeo, matArmor);
    antPod.position.set(antBasePt[0], headCenterY + antBasePt[1], antBasePt[2]);
    trunk.headPivot.add(antPod);
    antPodGeo.dispose();

    const antWhipGeo = makeLatheProfile([
        [0, 0], [0.009 * S, 0], [0.005 * S, 0.18 * S], [0.011 * S, 0.195 * S], [0, 0.205 * S]
    ], 8);
    const antWhip = makeMesh('helmet_comms_antenna_r', antWhipGeo, matMetal);
    antWhip.position.set(antBasePt[0] - 0.008 * S, headCenterY + antBasePt[1] + 0.024 * S, antBasePt[2] - 0.010 * S);
    antWhip.rotation.z = 0.12;
    trunk.headPivot.add(antWhip);
    antWhipGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSuit, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(makeMesh(`gauntlet_${side}`, cuffGeo, matArmor));
        cuffGeo.dispose();

        if (side === 'l') {
            const padGeo = makeRoundedBox(0.050 * S, 0.072 * S, 0.020 * S, 0.006 * S, 2, 2.3);
            const wristPad = makeMesh('wrist_geiger_pad_l', padGeo, matUnder);
            wristPad.position.set(0.044 * S, -L.lowerArmLen * 0.48, 0.016 * S);
            wristPad.rotation.y = Math.PI * 0.35;
            arm.lowerAttachFrame.add(wristPad);
            padGeo.dispose();

            const barGeo = makeRoundedBox(0.032 * S, 0.018 * S, 0.008 * S, 0.003 * S, 2, 2.2);
            const wristBar = makeMesh('wrist_geiger_screen_l', barGeo, matCore, false);
            wristBar.position.set(0.052 * S, -L.lowerArmLen * 0.46, 0.020 * S);
            wristBar.rotation.y = Math.PI * 0.35;
            arm.lowerAttachFrame.add(wristBar);
            barGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matUnder, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-8, 40] } : { z: [-40, 8] }
            });
            const pW = 0.13 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.14 * S, 0.024 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.14 * S), { oval: 0.72 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, matArmor);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const rimGeo = makeRoundedBox(0.042 * S, 0.036 * S, 0.118 * S, 0.008 * S, 2, 2.3);
                const rimMesh = makeMesh(`pauldron_guard_${side}`, rimGeo, matMetal);
                rimMesh.position.set(sgn * (pW * 0.24), 0.054 * S, 0);
                rimMesh.rotation.z = -sgn * 0.24;
                pPivot.add(rimMesh);
                rimGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSuit, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.02, yEndFrac: 0.32,
            clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`knee_guard_${side}`, kneeGeo, matArmor));
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matArmor, sole: matUnder, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, packCenterY, packCenterZ - L.packD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD + L.packD }
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-(L.shoulderHalfW * 0.85), trunk.toUpperTorsoY(L.shoulderLocalY + 0.08 * S), -0.02 * S], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });
    addSocket('hip_holster_r', trunk.hipsPivot, [-(L.hipSpreadX + 0.085 * S), 0.02 * S, 0.02 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['weapon_ranged', 'tool']
    });

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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