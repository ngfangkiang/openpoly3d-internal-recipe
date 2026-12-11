// Asset: clockwork_automaton | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi steampunk clockwork automaton (1.75m, biped_humanoid, brass cuirass, spinning chest escapement & dorsal wind-up key, monocle, 3 headgear variants)
// Rig: 11-joint golden skeleton (+ optional standard_15) + core_pivot, windup_key_pivot, pauldron_l/r_pivot

export const meta = {
    id: 'clockwork_automaton',
    name: 'Clockwork Automaton',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'rotary_windup_key'],
    sceneTags: ['character', 'automaton', 'clockwork', 'steampunk', 'brass', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'burnished_brass', options: ['burnished_brass', 'oxidized_copper', 'royal_porcelain'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.90, max: 1.22, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'brass_tophat', options: ['brass_tophat', 'dome_crest', 'bare_crown'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Burnished Brass', values: { colorway: 'burnished_brass', accentColor: '', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'brass_tophat', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Porcelain Clockboy', values: { colorway: 'royal_porcelain', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'bare_crown', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Brass Sentinel', values: { colorway: 'burnished_brass', accentColor: '#FF9E2C', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'brass_tophat', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Aether Night Watch', values: { colorway: 'oxidized_copper', accentColor: '#00E5FF', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'dome_crest', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Verdigris Vanguard', values: { colorway: 'oxidized_copper', accentColor: '#FF3B6B', buildWidth: 0.98, pauldronsTier: 3, headgearStyle: 'dome_crest', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['brass_gear_wrench', 'clockwork_backpack_wings', 'steampunk_top_hat', 'aether_pressure_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeBeveledExtrude,
        makeCogPoints, makeTaperedTube, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, makeHelmetShell, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['burnished_brass', 'oxidized_copper', 'royal_porcelain'], 'burnished_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.22, 1.06);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['brass_tophat', 'dome_crest', 'bare_crown'], 'brass_tophat');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        burnished_brass: { chassis: '#C99748', iron: '#3B424D', copper: '#A85E3B', face: '#F0E4D2', leather: '#5A3A22', cloth: '#7A2E3A', glow: '#FF9E2C' },
        oxidized_copper: { chassis: '#4E8E80', iron: '#2F3640', copper: '#C47A48', face: '#E4ECE8', leather: '#4A3324', cloth: '#2B4A5B', glow: '#00E5FF' },
        royal_porcelain: { chassis: '#E8DFD1', iron: '#353C4A', copper: '#D4A24C', face: '#FFF6E5', leather: '#5C3D28', cloth: '#2F5FA8', glow: '#3FB950' }
    };
    inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.burnished_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.046 * S,
        rCore: 0.068 * S,
        rDial: 0.032 * S,
        rEye: 0.064 * 0.42 * S,
        rKeyShaft: 0.020 * S
    });

    const matChassis = makeMat('mat_auto_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, hdrClearcoat: 0.30, microKind: 'panel_lines'
    });
    const matIron = makeMat('mat_auto_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.56, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matCopper = makeMat('mat_auto_copper', 'secondary_trim', {
        color: pal.copper, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matFace = makeMat('mat_auto_face', 'organic_skin', {
        color: pal.face, roughness: 0.44, metalness: 0.04
    });
    const matLeather = makeMat('mat_auto_leather', 'wood_natural', {
        color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather'
    });
    const matCloth = makeMat('mat_auto_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_auto_glass', 'glass_clear', {
        color: '#A5E3FA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_auto_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.9, pulseAmpRange: [0.85, 1.18] });

    const matGaugeDecal = makeCanvasDecal('mat_auto_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#F7EEDB';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = w * 0.045;
        ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
            ctx.strokeStyle = i % 3 === 0 ? '#8C2D2D' : '#3A414A';
            ctx.lineWidth = i % 3 === 0 ? w * 0.028 : w * 0.016;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.70, cy + Math.sin(a) * r * 0.70);
            ctx.lineTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88);
            ctx.stroke();
        }
        ctx.fillStyle = '#2B2F38';
        ctx.font = `bold ${Math.round(w * 0.13)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('XII', cx, cy - r * 0.44, w * 0.30);
        ctx.fillText('VI', cx, cy + r * 0.48, w * 0.25);
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.48, cy - r * 0.34);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.07, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.burnished_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_auto_chassis) matByName.mat_auto_chassis.color.set(p.chassis);
        if (matByName.mat_auto_iron) matByName.mat_auto_iron.color.set(p.iron);
        if (matByName.mat_auto_copper) matByName.mat_auto_copper.color.set(p.copper);
        if (matByName.mat_auto_face) matByName.mat_auto_face.color.set(p.face);
        if (matByName.mat_auto_leather) matByName.mat_auto_leather.color.set(p.leather);
        if (matByName.mat_auto_cloth) matByName.mat_auto_cloth.color.set(p.cloth);
        if (matByName.mat_auto_core) {
            matByName.mat_auto_core.color.set(g);
            setDayEmissive(matByName.mat_auto_core, g, 0.30);
            setNightEmissive(matByName.mat_auto_core, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matIron);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('auto_torso_under', torsoSpec.makeTorsoGeo(), matCloth));
    trunk.torsoPivot.add(torsoMesh);

    const cuirassGeo = bakeConvexEdgeHighlight(
        makeConformedGarmentShell(torsoSpec, 0.04 * S, L.torsoH * 0.93, { isArmorPlate: true, clearance: 0.012 * S, thickness: 0.018 * S }),
        0.10
    );
    const cuirassMesh = markNamedPart(makeMesh('auto_cuirass', cuirassGeo, matChassis));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.13 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('auto_waist_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.062 * S, 0.050 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckleMesh = makeMesh('auto_belt_buckle', buckleGeo, matCopper);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.014 * S, 0.006 * S, 2, 2.4);
    const buckleGem = makeMesh('auto_buckle_gem', buckleGemGeo, matCore, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.008 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    // Asymmetric focal #1: diagonal cross-chest leather bandolier + left-hip brass-clasped tool pouch
    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [0.11 * S * buildWidth, L.torsoH * 0.91, -0.02 * S],
        [-0.13 * S * buildWidth, 0.10 * S, 0.02 * S],
        { mode: 'cross_chest', inBackMountSpace: false, clearance: 0.018 * S, strapWidth: 0.036 * S, strapThick: 0.011 * S }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('auto_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.42, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.072 * S, 0.068 * S, 0.012 * S, 2, 2.4);
    const pouchMesh = markNamedPart(makeMesh('hip_pouch_l', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1] - 0.02 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.018 * S, 0.020 * S, 0.022 * S, 0.004 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp_l', pouchClaspGeo, matCopper, false);
    pouchClasp.position.set(pouchPos[0] + 0.024 * S, pouchPos[1] - 0.012 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    // Chest Clockwork Heart Porthole & Spinning Escapement Core
    const chestHeartY = L.torsoH * 0.62;
    const chestFrontPos = torsoSpec.evalOuterSurfaceAt(chestHeartY, 0, -0.004 * S);
    const chestHeartLocalY = trunk.toUpperTorsoY(chestHeartY);

    const portholeHousingGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rCore * 1.18, -0.022 * S], [L.rCore * 1.24, 0.014 * S],
        [L.rCore * 1.10, 0.024 * S], [L.rCore * 0.90, 0.016 * S], [0, 0.008 * S]
    ], 20);
    portholeHousingGeo.rotateX(Math.PI * 0.5);
    const portholeHousing = markNamedPart(makeMesh('chest_porthole_bezel', portholeHousingGeo, matCopper));
    portholeHousing.position.set(0, chestHeartLocalY, chestFrontPos[2]);
    trunk.upperTorsoHost.add(portholeHousing);
    portholeHousingGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, chestHeartLocalY, chestFrontPos[2] + 0.016 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'z' }
    });
    const coreCogGeo = makeBeveledExtrude(makeCogPoints(10, L.rCore * 0.80, L.rCore * 0.56, 0.48), 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 });
    corePivot.add(markNamedPart(makeMesh('chest_escapement_cog', coreCogGeo, matChassis)));
    coreCogGeo.dispose();

    const coreCrystalGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rCore * 0.36, -0.002 * S], [L.rCore * 0.30, 0.012 * S], [0, 0.018 * S]
    ], 12);
    coreCrystalGeo.rotateX(Math.PI * 0.5);
    corePivot.add(markNamedPart(makeMesh('chest_aether_core', coreCrystalGeo, matCore, false)));
    coreCrystalGeo.dispose();

    const portholeGlassGeo = makeLatheProfile([
        [0, 0.010 * S], [L.rCore * 0.88, 0.010 * S], [L.rCore * 0.82, 0.024 * S], [L.rCore * 0.45, 0.036 * S], [0, 0.040 * S]
    ], 18);
    portholeGlassGeo.rotateX(Math.PI * 0.5);
    const portholeGlass = makeMesh('chest_porthole_glass', portholeGlassGeo, matGlass, false);
    portholeGlass.position.set(0, chestHeartLocalY, chestFrontPos[2] + 0.008 * S);
    trunk.upperTorsoHost.add(portholeGlass);
    portholeGlassGeo.dispose();

    const rRivet = 0.0075 * S;
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rGeo = new THREE.SphereGeometry(rRivet, 8, 6);
        const rivet = makeMesh(`chest_rivet_${i}`, rGeo, matIron, false);
        rivet.position.set(Math.cos(ang) * L.rCore * 1.04, chestHeartLocalY + Math.sin(ang) * L.rCore * 1.04, chestFrontPos[2] + 0.020 * S);
        trunk.upperTorsoHost.add(rivet);
        rGeo.dispose();
    }

    // Asymmetric focal #2: circular brass pressure gauge on upper-left chest
    const gaugePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.80, 0.56, 0.002 * S);
    const gaugeCapGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rDial * 1.12, -0.012 * S], [L.rDial * 1.14, 0.010 * S],
        [L.rDial * 0.98, 0.012 * S], [0, 0.012 * S]
    ], 16);
    gaugeCapGeo.rotateX(Math.PI * 0.5);
    const gaugeCap = markNamedPart(makeMesh('chest_pressure_gauge', gaugeCapGeo, matCopper));
    gaugeCap.position.set(gaugePos[0], trunk.toUpperTorsoY(L.torsoH * 0.80), gaugePos[2]);
    gaugeCap.rotation.y = 0.45;
    trunk.upperTorsoHost.add(gaugeCap);
    gaugeCapGeo.dispose();
    mountSurfaceDecal('chest_gauge_dial', gaugeCap, matGaugeDecal, [L.rDial * 1.76, L.rDial * 1.76], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    // Back-View Focal Anchor: Dorsal Gearbox, Twin Copper Boiler Vents & Spinning Wind-Up Key
    const backMidY = L.torsoH * 0.58;
    const backSurface = torsoSpec.evalOuterAtY(backMidY);
    const backZ = -(backSurface.rz - 0.010 * S);
    const gearboxLocalY = trunk.toUpperTorsoY(backMidY);

    const gearboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.21 * S, 0.088 * S, 0.020 * S, 2, 2.4), 0.10);
    const gearboxMesh = markNamedPart(makeMesh('back_gearbox_case', gearboxGeo, matIron));
    gearboxMesh.position.set(0, gearboxLocalY, backZ - 0.036 * S);
    trunk.upperTorsoHost.add(gearboxMesh);
    gearboxGeo.dispose();

    const backSubCogGeo = makeBeveledExtrude(makeCogPoints(8, 0.044 * S, 0.030 * S, 0.46), 0.016 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 });
    const backSubCog = makeMesh('back_sub_cog', backSubCogGeo, matCopper);
    backSubCog.position.set(0.056 * S, gearboxLocalY + 0.048 * S, backZ - 0.082 * S);
    trunk.upperTorsoHost.add(backSubCog);
    backSubCogGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const ventGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.024 * S, 0.14 * S], [0.029 * S, 0.16 * S],
            [0.029 * S, 0.185 * S], [0.018 * S, 0.195 * S], [0, 0.195 * S]
        ], 12);
        const ventPipe = makeMesh(`back_vent_pipe_${side}`, ventGeo, matCopper);
        ventPipe.position.set(sgn * 0.072 * S, gearboxLocalY + 0.02 * S, backZ - 0.042 * S);
        ventPipe.rotation.x = -0.14;
        trunk.upperTorsoHost.add(ventPipe);
        ventGeo.dispose();
    }

    const windupPivot = mountPivotAtLocal('windup_key_pivot', trunk.upperTorsoHost, [0, gearboxLocalY - 0.01 * S, backZ - 0.076 * S], {
        role: 'windup_key', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z' }
    });
    const keyShaftGeo = makeLatheProfile([
        [0, 0.018 * S], [L.rKeyShaft * 1.4, 0.018 * S], [L.rKeyShaft * 1.35, -0.010 * S],
        [L.rKeyShaft, -0.016 * S], [L.rKeyShaft, -0.105 * S], [L.rKeyShaft * 1.5, -0.118 * S], [0, -0.128 * S]
    ], 14);
    keyShaftGeo.rotateX(Math.PI * 0.5);
    windupPivot.add(markNamedPart(makeMesh('windup_key_shaft', keyShaftGeo, matChassis)));
    keyShaftGeo.dispose();

    for (const sgn of [-1, 1]) {
        const bowPts = [
            [0, 0, -0.105 * S],
            [sgn * 0.042 * S, 0.056 * S, -0.115 * S],
            [sgn * 0.105 * S, 0.068 * S, -0.122 * S],
            [sgn * 0.126 * S, 0.008 * S, -0.124 * S],
            [sgn * 0.095 * S, -0.056 * S, -0.120 * S],
            [sgn * 0.036 * S, -0.048 * S, -0.114 * S],
            [0, 0, -0.105 * S]
        ];
        const bowGeo = makeTaperedTube(bowPts, [0.014 * S, 0.015 * S, 0.017 * S, 0.018 * S, 0.016 * S, 0.015 * S, 0.014 * S], 18, 10, { profile: 'd_trim', aspect: 1.25 });
        windupPivot.add(markNamedPart(makeMesh(`windup_key_bow_${sgn > 0 ? 'l' : 'r'}`, bowGeo, matChassis)));
        bowGeo.dispose();
    }

    // Ribbed Mechanical Neck & Sculpted Brass Collar
    const neckGeo = makeLatheProfile([
        [0, -0.055 * S], [0.060 * S, -0.055 * S], [0.054 * S, -0.025 * S],
        [0.060 * S, 0], [0.052 * S, 0.028 * S], [0.058 * S, 0.058 * S], [0, 0.058 * S]
    ], 14);
    const neckMesh = makeMesh('neck_column', neckGeo, matIron);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, -0.018 * S], [0.088 * S, -0.018 * S], [0.094 * S, 0.004 * S],
        [0.078 * S, 0.022 * S], [0.064 * S, 0.018 * S], [0, 0.014 * S]
    ], 18);
    const collarMesh = markNamedPart(makeMesh('auto_neck_collar', collarGeo, matCopper));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.004 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    // Head, Brass Cranial Shell, Eyes, Asymmetric Monocle & Headgear
    const headMesh = markNamedPart(makeMesh('auto_head_face', makeVinylHead(L.headH, 20), matFace));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const helmCfg = {
        style: 'open_face',
        expand: 1.032,
        crownExpand: 1.04,
        sideExpand: 1.03,
        backExpand: 1.04,
        wallThick: 0.016 * S,
        faceOpenHalfWDeg: 54,
        faceTopElevDeg: 32,
        faceBotElevDeg: -56
    };
    const craniumGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.10);
    const craniumMesh = markNamedPart(makeMesh('auto_head_cranium', craniumGeo, matChassis));
    craniumMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(craniumMesh);
    craniumGeo.dispose();

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: glowHex, pupilShape: 'round', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.face, skinMat: matFace
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22 });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matFace, nose: matCopper, lip: matIron }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
    });

    // Asymmetric focal #3: brass magnifying monocle over left eye (+X)
    const monoclePt = evalVinylHeadPoint(L.headH, 22, -4, 0.010 * S);
    const rLens = L.rEye * 1.48;
    const monocleRingGeo = makeLatheProfile([
        [rLens * 0.82, -0.008 * S], [rLens * 1.14, -0.008 * S], [rLens * 1.16, 0.012 * S],
        [rLens * 0.86, 0.012 * S], [rLens * 0.82, -0.008 * S]
    ], 18);
    monocleRingGeo.rotateX(Math.PI * 0.5);
    const monocleRing = markNamedPart(makeMesh('auto_monocle_frame', monocleRingGeo, matCopper));
    monocleRing.position.set(monoclePt[0], L.headH * 0.46 + monoclePt[1], monoclePt[2]);
    monocleRing.rotation.y = 0.36;
    trunk.headPivot.add(monocleRing);
    monocleRingGeo.dispose();

    const monocleGlassGeo = makeLatheProfile([
        [0, 0.004 * S], [rLens * 0.86, 0.004 * S], [rLens * 0.72, 0.013 * S], [0, 0.016 * S]
    ], 16);
    monocleGlassGeo.rotateX(Math.PI * 0.5);
    const monocleGlass = makeMesh('auto_monocle_lens', monocleGlassGeo, matGlass, false);
    monocleGlass.position.set(monoclePt[0], L.headH * 0.46 + monoclePt[1], monoclePt[2]);
    monocleGlass.rotation.y = 0.36;
    trunk.headPivot.add(monocleGlass);
    monocleGlassGeo.dispose();

    // Ear rotary dial pods
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalVinylHeadPoint(L.headH, sgn * 90, -2, 0.006 * S);
        const earGeo = makeLatheProfile([
            [0, -0.016 * S], [0.044 * S, -0.016 * S], [0.046 * S, 0.014 * S],
            [0.032 * S, 0.024 * S], [0, 0.024 * S]
        ], 14);
        earGeo.rotateZ(-sgn * Math.PI * 0.5);
        const earMesh = makeMesh(`ear_pod_${side}`, earGeo, matCopper);
        earMesh.position.set(earPt[0], L.headH * 0.46 + earPt[1], earPt[2]);
        trunk.headPivot.add(earMesh);
        earGeo.dispose();
    }

    // Headgear structure variants (adds/removes meshes cleanly)
    const crownBaseY = L.headH * 0.88;
    if (headgearStyle === 'brass_tophat') {
        const hatGroup = K.makeGroup('headgear_tophat_group');
        hatGroup.position.set(0, crownBaseY, -0.008 * S);
        hatGroup.rotation.set(-0.08, 0, -0.10);
        trunk.headPivot.add(hatGroup);

        const brimGeo = makeLatheProfile([
            [0, -0.012 * S], [0.225 * S, -0.006 * S], [0.232 * S, 0.010 * S],
            [0.215 * S, 0.016 * S], [0.140 * S, 0.014 * S], [0, 0.014 * S]
        ], 22);
        hatGroup.add(markNamedPart(makeMesh('tophat_brim', brimGeo, matIron)));
        brimGeo.dispose();

        const crownGeo = makeLatheProfile([
            [0, 0.008 * S], [0.142 * S, 0.008 * S], [0.138 * S, 0.065 * S],
            [0.156 * S, 0.175 * S], [0.146 * S, 0.192 * S], [0, 0.192 * S]
        ], 22);
        hatGroup.add(markNamedPart(makeMesh('tophat_crown', crownGeo, matIron)));
        crownGeo.dispose();

        const bandGeo = makeLatheProfile([
            [0, 0.016 * S], [0.148 * S, 0.016 * S], [0.146 * S, 0.056 * S], [0, 0.056 * S]
        ], 20);
        hatGroup.add(makeMesh('tophat_ribbon', bandGeo, matCloth));
        bandGeo.dispose();

        const hatCogGeo = makeBeveledExtrude(makeCogPoints(8, 0.036 * S, 0.024 * S, 0.45), 0.012 * S, 0.0025 * S, { axis: 'z', bevelSegments: 2 });
        const hatCog = makeMesh('tophat_side_cog', hatCogGeo, matCopper);
        hatCog.position.set(0.145 * S, 0.048 * S, 0.025 * S);
        hatCog.rotation.y = Math.PI * 0.42;
        hatGroup.add(hatCog);
        hatCogGeo.dispose();
    } else if (headgearStyle === 'dome_crest') {
        const crestPts = [
            [-0.08 * S, -0.02 * S], [0.09 * S, -0.02 * S], [0.11 * S, 0.035 * S],
            [0.02 * S, 0.095 * S], [-0.09 * S, 0.065 * S]
        ];
        const crestGeo = makeBeveledExtrude(crestPts, 0.024 * S, 0.005 * S, { axis: 'x', bevelSegments: 2 });
        const crestMesh = markNamedPart(makeMesh('dome_fin_crest', crestGeo, matCopper));
        crestMesh.position.set(0, crownBaseY + 0.032 * S, 0);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();

        const antGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.009 * S, 0.11 * S], [0.022 * S, 0.128 * S], [0, 0.148 * S]
        ], 10);
        const antMesh = makeMesh('dome_aether_spire', antGeo, matCore, false);
        antMesh.position.set(0, crownBaseY + 0.045 * S, -0.03 * S);
        trunk.headPivot.add(antMesh);
        antGeo.dispose();
    } else {
        const capGeo = makeLatheProfile([
            [0, -0.010 * S], [0.068 * S, -0.010 * S], [0.062 * S, 0.016 * S], [0.032 * S, 0.026 * S], [0, 0.026 * S]
        ], 16);
        const capMesh = markNamedPart(makeMesh('crown_vent_cap', capGeo, matCopper));
        capMesh.position.set(0, crownBaseY + 0.026 * S, 0);
        trunk.headPivot.add(capMesh);
        capGeo.dispose();
    }

    // Skinned Arms, Brass Sleeves, Gauntlets, Mitten Hands & Tiered Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matIron, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.056 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.14, yEndFrac: 0.82, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        arm.upperAttachFrame.add(makeMesh(`arm_sleeve_${side}`, sleeveGeo, matChassis));
        sleeveGeo.dispose();

        const gauntletGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.10, yEndFrac: 0.86, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`gauntlet_${side}`, gauntletGeo, matChassis)));
        gauntletGeo.dispose();

        const wristRingGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.76, yEndFrac: 0.92, clearance: 0.018 * S, flareTop: 0.004 * S, flareBot: 0.004 * S });
        arm.lowerAttachFrame.add(makeMesh(`wrist_ring_${side}`, wristRingGeo, matCopper));
        wristRingGeo.dispose();

        const elbowCapGeo = makeLatheProfile([
            [0, -0.014 * S], [0.030 * S, -0.014 * S], [0.032 * S, 0.010 * S], [0.020 * S, 0.018 * S], [0, 0.018 * S]
        ], 12);
        elbowCapGeo.rotateZ(-sgn * Math.PI * 0.5);
        const elbowCap = makeMesh(`elbow_cap_${side}`, elbowCapGeo, matCopper);
        elbowCap.position.set(sgn * 0.044 * S, 0, 0);
        arm.lowerAttachFrame.add(elbowCap);
        elbowCapGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matCopper, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const capW = 0.095 * S;
            const capGeo = makeCurvedPatch(capW, 0.10 * S, 0.018 * S, 2.6 / capW, 1.4 / (0.10 * S), { oval: 0.76 });
            const capMesh = makeMesh(`shoulder_cap_${side}`, capGeo, matCopper);
            capMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.45);
            capMesh.position.set(sgn * (L.shoulderHalfW + 0.012 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.042 * S), 0);
            trunk.upperTorsoHost.add(capMesh);
            capGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.10);
            const pH = 0.135 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.022 * S, 2.8 / pW, 1.4 / pH, { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matChassis));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const subW = pW * 0.88;
                const subGeo = makeCurvedPatch(subW, 0.095 * S, 0.016 * S, 2.6 / subW, 1.2 / (0.095 * S), { oval: 0.70 });
                const subMesh = makeMesh(`pauldron_lamella_${side}`, subGeo, matCopper);
                subMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.62);
                subMesh.position.set(sgn * (pW * 0.58), -0.024 * S, 0);
                pPivot.add(subMesh);
                subGeo.dispose();
            }
        }
    }

    // Skinned Legs, Brass Cuisses, Knee Guards & Riveted Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matIron, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const cuisseGeo = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.14, yEndFrac: 0.82, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        leg.upperAttachFrame.add(makeMesh(`thigh_cuisse_${side}`, cuisseGeo, matChassis));
        cuisseGeo.dispose();

        const kneeGeo = makeCurvedPatch(0.088 * S, 0.082 * S, 0.018 * S, 2.2 / (0.088 * S), 1.6 / (0.082 * S), { oval: 0.78 });
        const kneeMesh = makeMesh(`knee_guard_${side}`, kneeGeo, matCopper);
        kneeMesh.position.set(0, -0.008 * S, 0.060 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matIron, hardware: matCopper
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Universal Blind-Plug Sockets + Role Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.hipSpreadX + 0.09 * S, 0.02 * S, -0.02 * S], [0.22, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee', 'tool']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.hipSpreadX + 0.08 * S, 0.06 * S, 0.04 * S], [0, Math.PI * 0.42, 0], {
        accepts: ['pickup', 'tome']
    });

    // Analytical Physics Colliders
    addAutoCollider(animGroup, { name: 'col_auto_body', type: 'capsule', parentNode: animGroup, layer: 'character' });
    addCollider({
        name: 'col_auto_head', type: 'sphere', parentNode: trunk.headPivot,
        center: [0, L.headH * 0.46, 0], radius: L.headH * 0.52, layer: 'character'
    });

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