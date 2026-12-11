// Asset: goblin_bomber | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Goblin Bomber with articulated ears, tusked jaw morphs,
// diagonal bomb bandolier, rear powder-keg pack, and tiered sapper headgear/pauldrons.

export const meta = {
    id: 'goblin_bomber',
    name: 'Goblin Bomber',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'explosive_pack'],
    sceneTags: ['character', 'goblin', 'monster', 'orc_monster', 'bomber', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moss_sapper', options: ['moss_sapper', 'cinder_pyro', 'toxic_alchemist'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.9, max: 1.22, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'blast_goggles', options: ['blast_goggles', 'iron_pot_helm', 'bare_mohawk'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Moss Sapper',
            values: { colorway: 'moss_sapper', accentColor: '', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'blast_goggles', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Agile Runner',
            values: { colorway: 'moss_sapper', accentColor: '', buildWidth: 0.9, pauldronsTier: 1, headgearStyle: 'bare_mohawk', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Siege Demolitionist',
            values: { colorway: 'cinder_pyro', accentColor: '', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'iron_pot_helm', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Fuse Lit',
            values: { colorway: 'toxic_alchemist', accentColor: '#FF9E2C', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'iron_pot_helm', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Cinder Grenadier',
            values: { colorway: 'cinder_pyro', accentColor: '#FF3B6B', buildWidth: 0.98, pauldronsTier: 3, headgearStyle: 'blast_goggles', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['goblin_black_powder_bomb', 'iron_dynamite_bundle', 'goblin_sapper_cart', 'goblin_watch_barricade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor,
        mountPivotAtLocal, makeOffsetGroup, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, buildStylizedEye,
        buildHumanoidFacialFeatures, buildStylizedHairstyle, makeSkinnedLimb,
        makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moss_sapper', 'cinder_pyro', 'toxic_alchemist'], 'moss_sapper');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.9, 1.22, 1.06);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['blast_goggles', 'iron_pot_helm', 'bare_mohawk'], 'blast_goggles');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        moss_sapper: {
            skin: '#6B9B4B', tunic: '#8E3B36', leather: '#5A3A22', iron: '#3A414A',
            brass: '#D4A24C', wood: '#8C5B32', hair: '#2B2420', glass: '#8FD3F4',
            iris: '#FFB830', ember: '#FF9E2C', dynamite: '#C93B4B'
        },
        cinder_pyro: {
            skin: '#7A9A4E', tunic: '#4A3832', leather: '#472E1E', iron: '#333840',
            brass: '#E0A842', wood: '#6E4726', hair: '#262A34', glass: '#F4A261',
            iris: '#FF5E3A', ember: '#FF6B2C', dynamite: '#D64545'
        },
        toxic_alchemist: {
            skin: '#5D9E68', tunic: '#3B4258', leather: '#3D2E28', iron: '#363E4A',
            brass: '#C9A449', wood: '#755034', hair: '#232732', glass: '#7CE89E',
            iris: '#7CFF4E', ember: '#00E5FF', dynamite: '#9B4DCA'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.moss_sapper;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.43 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.44 * S,
        shoulderLocalY: 0.36 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        kegH: 0.33 * S,
        rKeg: 0.115 * S,
        rBomb: 0.052 * S,
        rMedallion: 0.056 * S
    });

    const matSkin = makeMat('mat_goblin_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matTunic = makeMat('mat_bomber_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_bomber_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matIron = makeMat('mat_bomber_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_bomber_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matWood = makeMat('mat_bomber_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matHair = makeMat('mat_bomber_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matDynamite = makeMat('mat_dynamite_wrap', 'cloth_accent', { color: pal.dynamite, roughness: 0.78, metalness: 0.02 });
    const matGlass = makeMat('mat_goggle_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.82, depthWrite: false,
        nightEmissive: emberHex, nightEmissiveIntensity: 0.35, nightUseAccent: true
    });
    const matEmber = makeMat('mat_fuse_ember', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.08,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.35,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matBombDecal = makeCanvasDecal('mat_keg_hazard_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B2624';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E0A842';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E0A842';
        ctx.beginPath();
        ctx.arc(w * 0.48, h * 0.56, w * 0.19, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(w * 0.43, h * 0.31, w * 0.11, w * 0.10);
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.31);
        ctx.quadraticCurveTo(w * 0.62, h * 0.18, w * 0.72, h * 0.25);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('BOOM', w * 0.5, h * 0.87, w * 0.64);
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moss_sapper;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_goblin_skin) matByName.mat_goblin_skin.color.set(p.skin);
        if (matByName.mat_bomber_tunic) matByName.mat_bomber_tunic.color.set(p.tunic);
        if (matByName.mat_bomber_leather) matByName.mat_bomber_leather.color.set(p.leather);
        if (matByName.mat_bomber_iron) matByName.mat_bomber_iron.color.set(p.iron);
        if (matByName.mat_bomber_brass) matByName.mat_bomber_brass.color.set(p.brass);
        if (matByName.mat_bomber_wood) matByName.mat_bomber_wood.color.set(p.wood);
        if (matByName.mat_dynamite_wrap) matByName.mat_dynamite_wrap.color.set(p.dynamite);
        if (matByName.mat_goggle_glass) {
            matByName.mat_goggle_glass.color.set(p.glass);
            setNightEmissive(matByName.mat_goggle_glass, eHex, 0.35);
        }
        if (matByName.mat_fuse_ember) {
            matByName.mat_fuse_ember.color.set(eHex);
            setDayEmissive(matByName.mat_fuse_ember, eHex, 0.35);
            setNightEmissive(matByName.mat_fuse_ember, eHex, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    trunk.torsoPivot.add(markNamedPart(makeMesh('goblin_torso', torsoSpec.makeTorsoGeo(), matSkin)));

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 22, lapelFlare: 0.014 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('sapper_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    if (pauldronsTier === 3) {
        const bibGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.52, L.torsoH * 0.92, {
            isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S
        });
        const bibMesh = markNamedPart(makeMesh('blast_chest_bib', bibGeo, matIron));
        bibMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
        trunk.upperTorsoHost.add(bibMesh);
        bibGeo.dispose();
    }

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.14 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('sapper_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.003 * S);
    const buckleGeo = makeRoundedBox(0.062 * S, 0.054 * S, 0.024 * S, 0.008 * S, 2, 2.5);
    const buckle = makeMesh('belt_buckle', buckleGeo, matBrass, false);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.40, L.torsoH * 0.90, 0.01 * S],
        [-L.torsoW * 0.36, 0.10 * S, 0.01 * S],
        { mode: 'cross_chest', clearance: 0.028 * S, strapWidth: 0.048 * S, strapThick: 0.014 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('bomb_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const chargeGeo = makeLatheProfile([
        [0, -0.024 * S], [0.018 * S, -0.024 * S], [0.021 * S, -0.014 * S],
        [0.021 * S, 0.014 * S], [0.015 * S, 0.024 * S], [0, 0.024 * S]
    ], 12);
    for (let i = 0; i < 3; i++) {
        const t = 0.24 + i * 0.26;
        const yCh = L.torsoH * (0.28 + t * 0.56);
        const ang = (0.38 - t * 0.78) * Math.PI * 0.45;
        const pCh = torsoSpec.evalOuterSurfaceAt(yCh, ang, 0.022 * S);
        const chargeMesh = makeMesh(`bandolier_charge_${i + 1}`, chargeGeo, i === 1 ? matDynamite : matBrass);
        chargeMesh.position.set(pCh[0], pCh[1], pCh[2]);
        chargeMesh.rotation.set(0.18, ang, -0.58 + (rand() - 0.5) * 0.08);
        trunk.torsoPivot.add(chargeMesh);
    }
    chargeGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, Math.PI * 0.52, 0.022 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.095 * S, 0.082 * S, 0.016 * S, 2, 2.4);
    const pouchMesh = markNamedPart(makeMesh('hip_powder_pouch', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.z = -0.14;
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const flapGeo = makeRoundedBox(0.074 * S, 0.036 * S, 0.086 * S, 0.01 * S, 2, 2.3);
    const flapMesh = makeMesh('hip_pouch_flap', flapGeo, matBrass, false);
    flapMesh.position.set(pouchPos[0] + 0.008 * S, pouchPos[1] + 0.036 * S, pouchPos[2]);
    flapMesh.rotation.z = -0.14;
    trunk.torsoPivot.add(flapMesh);
    flapGeo.dispose();

    const miniBombGeo = makeLatheProfile([
        [0, -L.rBomb], [L.rBomb * 0.62, -L.rBomb * 0.82], [L.rBomb, -L.rBomb * 0.25],
        [L.rBomb, L.rBomb * 0.25], [L.rBomb * 0.68, L.rBomb * 0.80], [L.rBomb * 0.34, L.rBomb * 0.96],
        [L.rBomb * 0.34, L.rBomb * 1.18], [0, L.rBomb * 1.18]
    ], 14);
    const bombCollarGeo = makeLatheProfile([
        [0, -0.01 * S], [0.024 * S, -0.01 * S], [0.024 * S, 0.012 * S], [0, 0.012 * S]
    ], 10);
    for (let i = 0; i < 2; i++) {
        const angB = -Math.PI * (0.42 + i * 0.22);
        const pB = torsoSpec.evalOuterSurfaceAt(0.08 * S, angB, 0.036 * S);
        const bombMesh = makeMesh(`hip_bomb_${i + 1}`, miniBombGeo, matIron);
        bombMesh.position.set(pB[0], pB[1] - 0.015 * S, pB[2]);
        bombMesh.rotation.set(0.15, angB, 0.22);
        trunk.torsoPivot.add(bombMesh);

        const collar = makeMesh(`hip_bomb_collar_${i + 1}`, bombCollarGeo, matBrass, false);
        collar.position.set(pB[0], pB[1] + L.rBomb * 0.92, pB[2]);
        trunk.torsoPivot.add(collar);
    }
    miniBombGeo.dispose();
    bombCollarGeo.dispose();

    // ---- Dedicated Back-View Focal Anchor: Powder Keg Pack + Lit Fuse Core ----
    const kegCenterY = trunk.toUpperTorsoY(L.torsoH * 0.56);
    const kegCenterZ = -(L.torsoD * 0.5 + L.rKeg * 0.82);

    const kegGeo = makeLatheProfile([
        [0, -L.kegH * 0.5], [L.rKeg * 0.84, -L.kegH * 0.5], [L.rKeg * 0.98, -L.kegH * 0.22],
        [L.rKeg * 1.02, 0], [L.rKeg * 0.98, L.kegH * 0.22], [L.rKeg * 0.84, L.kegH * 0.5], [0, L.kegH * 0.5]
    ], 16);
    const kegMesh = markNamedPart(makeMesh('back_powder_keg', kegGeo, matWood));
    kegMesh.position.set(0, kegCenterY, kegCenterZ);
    kegMesh.rotation.x = 0.08;
    trunk.upperTorsoHost.add(kegMesh);
    kegGeo.dispose();

    const hoopGeo = makeLatheProfile([
        [0, -0.015 * S], [L.rKeg * 1.07, -0.015 * S], [L.rKeg * 1.07, 0.015 * S], [0, 0.015 * S]
    ], 16);
    for (const hSign of [-1, 1]) {
        const hoop = makeMesh(`keg_hoop_${hSign > 0 ? 'top' : 'bot'}`, hoopGeo, matIron);
        hoop.position.set(0, kegCenterY + hSign * L.kegH * 0.26, kegCenterZ + hSign * 0.008 * S);
        hoop.rotation.x = 0.08;
        trunk.upperTorsoHost.add(hoop);
    }
    hoopGeo.dispose();

    const harnessGeo = makeRoundedBox(0.044 * S, 0.16 * S, 0.095 * S, 0.01 * S, 2, 2.3);
    for (const sgn of [-1, 1]) {
        const brace = makeMesh(`keg_harness_${sgn > 0 ? 'l' : 'r'}`, harnessGeo, matLeather);
        brace.position.set(sgn * 0.068 * S, kegCenterY, -(L.torsoD * 0.42));
        trunk.upperTorsoHost.add(brace);
    }
    harnessGeo.dispose();

    const medallionGeo = new THREE.CylinderGeometry(L.rMedallion, L.rMedallion, 0.018 * S, 16);
    medallionGeo.rotateX(Math.PI * 0.5);
    const medallion = makeMesh('keg_rear_medallion', medallionGeo, matIron);
    medallion.position.set(0, kegCenterY, kegCenterZ - L.rKeg * 0.96);
    trunk.upperTorsoHost.add(medallion);
    mountSurfaceDecal('keg_hazard_emblem', medallion, matBombDecal, [L.rMedallion * 1.8, L.rMedallion * 1.8], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045
    });

    const bungGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.024 * S, 0.036 * S], [0, 0.036 * S]
    ], 12);
    const bungMesh = makeMesh('keg_top_bung', bungGeo, matBrass);
    bungMesh.position.set(0, kegCenterY + L.kegH * 0.47, kegCenterZ + 0.014 * S);
    trunk.upperTorsoHost.add(bungMesh);
    bungGeo.dispose();

    const fusePts = [
        [0, kegCenterY + L.kegH * 0.50, kegCenterZ + 0.014 * S],
        [0.025 * S, kegCenterY + L.kegH * 0.64, kegCenterZ - 0.01 * S],
        [0.065 * S, kegCenterY + L.kegH * 0.72, kegCenterZ - 0.045 * S],
        [0.095 * S, kegCenterY + L.kegH * 0.67, kegCenterZ - 0.072 * S]
    ];
    const fuseGeo = makeTaperedTube(fusePts, [0.012 * S, 0.011 * S, 0.010 * S, 0.009 * S], 14, 8);
    trunk.upperTorsoHost.add(makeMesh('keg_fuse_cord', fuseGeo, matLeather));
    fuseGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0.095 * S, kegCenterY + L.kegH * 0.67, kegCenterZ - 0.072 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 45, spinAxis: 'y', bobAmpMeters: 0.008, bobHz: 2.2 }
    });
    const sparkGeo = makeLatheProfile([
        [0, -0.026 * S], [0.022 * S, -0.008 * S], [0.028 * S, 0.006 * S],
        [0.014 * S, 0.024 * S], [0, 0.032 * S]
    ], 10);
    corePivot.add(markNamedPart(makeMesh('fuse_spark_core', sparkGeo, matEmber, false)));
    sparkGeo.dispose();

    const stickGeo = makeLatheProfile([
        [0, -0.105 * S], [0.018 * S, -0.105 * S], [0.018 * S, 0.105 * S], [0, 0.105 * S]
    ], 10);
    for (let i = 0; i < 2; i++) {
        const stick = makeMesh(`keg_dynamite_${i + 1}`, stickGeo, matDynamite);
        stick.position.set(-(L.rKeg * 0.92 + i * 0.022 * S), kegCenterY + 0.02 * S, kegCenterZ + (i === 0 ? 0.018 * S : -0.014 * S));
        stick.rotation.z = 0.12;
        trunk.upperTorsoHost.add(stick);
    }
    stickGeo.dispose();

    // ---- Head, Face, Pointed Goblin Ears & Headgear ----
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.014 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('goblin_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pal.iris, pupilShape: 'slit',
            highlightStyle: 'single', showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw'
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalVinylHeadPoint(L.headH, sgn * 88, 2, -0.014 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [earAnchor[0], earAnchor[1] + L.headH * 0.46, earAnchor[2]], {
            role: 'ear_twitch', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-18, 18], z: [-15, 15] }
        });
        const earPts = [
            [0, 0, 0],
            [sgn * 0.075 * S, 0.018 * S, -0.018 * S],
            [sgn * 0.155 * S, 0.048 * S, -0.042 * S],
            [sgn * 0.215 * S, 0.068 * S, -0.062 * S]
        ];
        const earGeo = makeTaperedTube(earPts, [0.036 * S, 0.032 * S, 0.018 * S, 0.005 * S], 12, 10, {
            profile: 'blade_lock', aspect: 0.72, normalHint: [0, 1, 0]
        });
        earPivot.add(markNamedPart(makeMesh(`goblin_ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();

        if (side === 'l') {
            const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 8, 14);
            const ringMesh = makeMesh('ear_brass_ring', ringGeo, matBrass, false);
            ringMesh.position.set(sgn * 0.125 * S, 0.022 * S, -0.032 * S);
            ringMesh.rotation.y = Math.PI * 0.35;
            earPivot.add(ringMesh);
        }
    }

    if (headgearStyle === 'iron_pot_helm') {
        const hairUnder = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hairUnder.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairUnder.group);

        const helmCfg = { style: 'combat_helm', faceOpenHalfWDeg: 62, crownExpand: 1.08, sideExpand: 1.07, backExpand: 1.08, brimWidth: 0.022 * S };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('iron_pot_helm', helmGeo, matIron));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'combat_goggle' });
        const visorMesh = markNamedPart(makeMesh('helm_blast_visor', visorGeo, matGlass));
        visorMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();

        const finialGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.026 * S, 0.024 * S], [0.014 * S, 0.052 * S], [0, 0.062 * S]
        ], 10);
        const finial = makeMesh('helm_brass_finial', finialGeo, matBrass);
        finial.position.set(0, L.headH * 0.99, -0.01 * S);
        trunk.headPivot.add(finial);
        finialGeo.dispose();
    } else if (headgearStyle === 'blast_goggles') {
        const hairMohawk = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: false, claspMat: matBrass });
        hairMohawk.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairMohawk.group);

        const strapPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + i * 22.5;
            const pt = evalVinylHeadPoint(L.headH, az, 26, 0.014 * S);
            strapPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const strapGeo = makeTaperedTube(strapPts, 0.018 * S, 24, 8, { closed: true, profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh('goggle_head_strap', strapGeo, matLeather)));
        strapGeo.dispose();

        const rimGeo = makeLatheProfile([
            [0, -0.018 * S], [0.054 * S, -0.018 * S], [0.058 * S, 0.014 * S], [0.044 * S, 0.022 * S], [0, 0.022 * S]
        ], 14);
        const lensGeo = makeLatheProfile([
            [0, -0.008 * S], [0.042 * S, -0.008 * S], [0.042 * S, 0.010 * S], [0.024 * S, 0.020 * S], [0, 0.023 * S]
        ], 14);
        for (const sgn of [-1, 1]) {
            const gPt = evalVinylHeadPoint(L.headH, sgn * 24, 28, 0.018 * S);
            const gGrp = makeOffsetGroup(trunk.headPivot, `goggle_${sgn > 0 ? 'l' : 'r'}_offset`, [Math.PI * 0.36, sgn * 0.32, 0], [gPt[0], gPt[1] + L.headH * 0.46, gPt[2]]);
            gGrp.add(makeMesh(`goggle_rim_${sgn > 0 ? 'l' : 'r'}`, rimGeo, matBrass));
            const lens = makeMesh(`goggle_lens_${sgn > 0 ? 'l' : 'r'}`, lensGeo, matGlass, false);
            lens.position.y = 0.012 * S;
            gGrp.add(lens);
        }
        rimGeo.dispose();
        lensGeo.dispose();
    } else {
        const hairWild = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matBrass });
        hairWild.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairWild.group);
    }

    // ---- Arms, Bracers, Mitten Hands & Tiered Pauldrons ----
    const spikeGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.006 * S, 0.044 * S], [0, 0.052 * S]], 8);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.05, yEndFrac: 0.62, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.012 * S });
        arm.upperAttachFrame.add(makeMesh(`sleeve_${side}`, sleeveGeo, matTunic));
        sleeveGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.88, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, bracerGeo, matLeather));
        bracerGeo.dispose();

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
                sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.035 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.85 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier === 3) {
                const spike = makeMesh(`pauldron_spike_${side}`, spikeGeo, matBrass);
                spike.position.set(sgn * (pW * 0.46), 0.044 * S, 0);
                spike.rotation.z = -sgn * 0.52;
                pPivot.add(spike);
            }
        }
    }
    spikeGeo.dispose();

    // ---- Legs, Knee Wraps & Riveted Sapper Boots ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeWrapGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.04, yEndFrac: 0.36, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        leg.lowerAttachFrame.add(makeMesh(`knee_wrap_${side}`, kneeWrapGeo, matIron));
        kneeWrapGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHair, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // ---- Mandatory & Role-Driven Sockets + Analytical Collider ----
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.54, 0.06 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });
    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, 0, 0.09 * S], [0, 0, 0], {
            accepts: ['vfx_breath']
        });
    }

    addAutoCollider(animGroup, { name: 'col_goblin_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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