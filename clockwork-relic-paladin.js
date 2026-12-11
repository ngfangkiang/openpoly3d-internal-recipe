// Asset: clockwork_relic_paladin | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Clockwork Relic Paladin with hinged visor, spinning chest chronometer core & dorsal escapement pack
export const meta = {
    id: 'clockwork_relic_paladin',
    name: 'Clockwork Relic Paladin',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'clockwork_mechanism'],
    sceneTags: ['character', 'paladin', 'clockwork', 'relic', 'steampunk', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gilded_relic', options: ['gilded_relic', 'obsidian_chronos', 'verdigris_sentinel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.94, max: 1.24, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'visor_helm', options: ['visor_helm', 'open_circlet', 'sealed_relic'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Gilded Relic',
            values: { colorway: 'gilded_relic', accentColor: '', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'visor_helm', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Squire Circlet',
            values: { colorway: 'verdigris_sentinel', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'open_circlet', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Reliquary',
            values: { colorway: 'gilded_relic', accentColor: '#FF9E2C', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'sealed_relic', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Obsidian Night',
            values: { colorway: 'obsidian_chronos', accentColor: '#00E5FF', buildWidth: 1.12, pauldronsTier: 3, headgearStyle: 'visor_helm', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Verdigris Open',
            values: { colorway: 'verdigris_sentinel', accentColor: '#FF3B6B', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'open_circlet', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['clockwork_relic_greatsword', 'chronos_aegis_shield', 'brass_escapement_wings', 'steampunk_reliquary_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeCurvedPatch,
        makeLatheProfile, makeTaperedTube, makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
        makeVinylHead, makeHelmetShell, makeHelmetVisor, evalVinylHeadPoint,
        mountPivotAtLocal, makeBonePivot, makeOffsetGroup, makeStrutBetween,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gilded_relic', 'obsidian_chronos', 'verdigris_sentinel'], 'gilded_relic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.24, 1.12);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['visor_helm', 'open_circlet', 'sealed_relic'], 'visor_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        gilded_relic: {
            plate: '#E4DDD0', cloth: '#2B4C7E', leather: '#4E3320', brass: '#D4A24C',
            iron: '#3A414A', skin: '#F4C6A8', hair: '#3B2820', core: '#00E5FF', blush: '#FF8A80'
        },
        obsidian_chronos: {
            plate: '#343A46', cloth: '#9E2A3B', leather: '#23262E', brass: '#C88A52',
            iron: '#262B34', skin: '#EBC0A4', hair: '#262A34', core: '#FF9E2C', blush: '#F07C72'
        },
        verdigris_sentinel: {
            plate: '#4A7C74', cloth: '#D6C7A9', leather: '#5A3A22', brass: '#D8AE58',
            iron: '#3D342C', skin: '#F2C1A0', hair: '#4A3326', core: '#3FB950', blush: '#FF8A80'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.gilded_relic;
    const coreHex = resolveHex(accentColor, pal.core);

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
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.048 * S,
        rDial: 0.044 * S,
        rBackCog: 0.082 * S,
        backPackD: 0.092 * S
    });

    const matSkin = makeMat('mat_paladin_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matPlate = makeMat('mat_paladin_plate', 'primary_surface', {
        color: pal.plate, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.82, hdrClearcoat: 0.25, microKind: 'panel_lines'
    });
    const matCloth = makeMat('mat_paladin_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_paladin_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_paladin_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matIron = makeMat('mat_paladin_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.85
    });
    const matHair = makeMat('mat_paladin_hair', 'primary_surface', {
        color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72
    });
    const matBlush = makeMat('mat_paladin_blush', 'organic_skin', {
        color: pal.blush, roughness: 0.50, metalness: 0.0
    });
    const matGlass = makeMat('mat_paladin_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.40, depthWrite: false
    });
    const matCore = makeMat('mat_paladin_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.28,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matChronoDial = makeCanvasDecal('mat_paladin_chrono_dial', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.47;
        ctx.fillStyle = '#1B2028';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx, cy, rad - 8, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.64, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2;
            const rIn = i % 3 === 0 ? rad * 0.68 : rad * 0.78;
            ctx.strokeStyle = i % 3 === 0 ? '#FFF6E5' : pal.brass;
            ctx.lineWidth = i % 3 === 0 ? 5 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * rIn, cy + Math.sin(ang) * rIn);
            ctx.lineTo(cx + Math.cos(ang) * (rad - 14), cy + Math.sin(ang) * (rad - 14));
            ctx.stroke();
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('XII', cx, cy - rad * 0.42, w * 0.35);
    }, {
        size: 256, clipCircle: true, roughness: 0.22, metalness: 0.25,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.12,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gilded_relic;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_paladin_plate) matByName.mat_paladin_plate.color.set(p.plate);
        if (matByName.mat_paladin_cloth) matByName.mat_paladin_cloth.color.set(p.cloth);
        if (matByName.mat_paladin_leather) matByName.mat_paladin_leather.color.set(p.leather);
        if (matByName.mat_paladin_brass) matByName.mat_paladin_brass.color.set(p.brass);
        if (matByName.mat_paladin_iron) matByName.mat_paladin_iron.color.set(p.iron);
        if (matByName.mat_paladin_hair) matByName.mat_paladin_hair.color.set(p.hair);
        if (matByName.mat_paladin_core) {
            matByName.mat_paladin_core.color.set(cHex);
            setDayEmissive(matByName.mat_paladin_core, cHex, 0.28);
            setNightEmissive(matByName.mat_paladin_core, cHex, 1.45);
        }
        if (matByName.mat_paladin_chrono_dial) {
            setDayEmissive(matByName.mat_paladin_chrono_dial, cHex, 0.12);
            setNightEmissive(matByName.mat_paladin_chrono_dial, cHex, 0.65);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matLeather));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.95, {
        clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.020 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_gambeson', tunicGeo, matCloth)));
    tunicGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.42, L.torsoH * 0.93, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.020 * S
    }), 0.10);
    const cuirassMesh = markNamedPart(makeMesh('char_cuirass', cuirassGeo, matPlate));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.14 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.064 * S, 0.054 * S, 0.024 * S, 0.009 * S, 2, 2.5);
    const buckleMesh = makeMesh('char_belt_buckle', buckleGeo, matBrass);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matCore, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    trunk.torsoPivot.add(buckleGem);

    const bandolierStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.65, 0.012 * S);
    const bandolierEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.15, 0.012 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, bandolierStart, bandolierEnd, {
        mode: 'cross_chest', clearance: 0.020 * S, strapWidth: 0.036 * S, strapThick: 0.011 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('relic_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const claspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.56, 0.35, 0.024 * S);
    const claspCogGeo = makeBeveledExtrude(makeCogPoints(8, 0.026 * S, 0.018 * S, 0.46), 0.010 * S, 0.002 * S, { axis: 'z' });
    const claspCog = makeMesh('bandolier_clasp_cog', claspCogGeo, matBrass);
    claspCog.position.set(claspPos[0], claspPos[1], claspPos[2]);
    trunk.torsoPivot.add(claspCog);
    claspCogGeo.dispose();

    const chronoY = L.torsoH * 0.68;
    const chronoAnchor = torsoSpec.evalOuterSurfaceAt(chronoY, 0, 0.002 * S);
    const chronoLocalY = trunk.toUpperTorsoY(chronoY);
    const bezelGeo = makeLatheProfile([
        [0, 0], [L.rDial * 1.18, 0], [L.rDial * 1.24, 0.010 * S],
        [L.rDial * 1.14, 0.022 * S], [L.rDial * 0.96, 0.022 * S],
        [L.rDial * 0.94, 0.009 * S], [0, 0.009 * S]
    ], 24);
    const bezelMesh = markNamedPart(makeMesh('chest_chronometer_bezel', bezelGeo, matBrass));
    bezelMesh.rotation.x = Math.PI * 0.5;
    bezelMesh.position.set(0, chronoLocalY, chronoAnchor[2] - 0.004 * S);
    trunk.upperTorsoHost.add(bezelMesh);
    bezelGeo.dispose();

    const dialPlateGeo = new THREE.CylinderGeometry(L.rDial * 0.94, L.rDial * 0.94, 0.008 * S, 20);
    const dialPlate = makeMesh('chest_chronometer_dial_plate', dialPlateGeo, matIron);
    dialPlate.rotation.x = Math.PI * 0.5;
    dialPlate.position.set(0, chronoLocalY, chronoAnchor[2] + 0.005 * S);
    trunk.upperTorsoHost.add(dialPlate);
    mountSurfaceDecal('chest_chronometer_face', dialPlate, matChronoDial, [L.rDial * 1.66, L.rDial * 1.66], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: trunk.upperTorsoHost
    });

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, chronoLocalY, chronoAnchor[2] + 0.015 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 12, spinAxis: 'z' }
    });
    const coreCogGeo = makeBeveledExtrude(makeCogPoints(10, L.rDial * 0.62, L.rDial * 0.42, 0.44), 0.007 * S, 0.0018 * S, { axis: 'z' });
    corePivot.add(makeMesh('chest_core_cog', coreCogGeo, matBrass));
    coreCogGeo.dispose();
    const coreGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0));
    corePivot.add(makeMesh('chest_core_crystal', coreGemGeo, matCore, false));

    const lensGeo = makeLatheProfile([
        [0, 0], [L.rDial * 0.92, 0], [L.rDial * 0.84, 0.009 * S],
        [L.rDial * 0.52, 0.016 * S], [0, 0.018 * S]
    ], 20);
    const lensMesh = makeMesh('chest_chronometer_lens', lensGeo, matGlass, false);
    lensMesh.rotation.x = Math.PI * 0.5;
    lensMesh.position.set(0, chronoLocalY, chronoAnchor[2] + 0.014 * S);
    trunk.upperTorsoHost.add(lensMesh);
    lensGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.12 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const gorgetGeo = makeLatheProfile([
        [0, 0], [0.098 * S, 0], [0.104 * S, 0.016 * S],
        [0.088 * S, 0.044 * S], [0.068 * S, 0.044 * S], [0, 0.022 * S]
    ], 20);
    const gorgetMesh = markNamedPart(makeMesh('neck_gorget', gorgetGeo, matBrass));
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.115 * S, 0.145 * S, 0.016 * S, 1.8 / (0.115 * S), 0.7 / (0.145 * S), { oval: 0.35 }), 0.10);
        const tasset = makeMesh(`hip_tasset_${side}`, tassetGeo, matPlate);
        tasset.position.set(sgn * (pelvisW * 0.5 + 0.008 * S), -0.025 * S, 0.018 * S);
        tasset.rotation.set(0.06, sgn * Math.PI * 0.46, sgn * 0.14);
        trunk.hipsPivot.add(tasset);
        tassetGeo.dispose();

        const trimGeo = makeRoundedBox(0.020 * S, 0.020 * S, 0.014 * S, 0.004 * S, 2, 2.4);
        const trim = makeMesh(`hip_tasset_rivet_${side}`, trimGeo, matBrass);
        trim.position.set(sgn * (pelvisW * 0.5 + 0.020 * S), 0.020 * S, 0.022 * S);
        trunk.hipsPivot.add(trim);
        trimGeo.dispose();
    }

    const pouchGeo = makeRoundedBox(0.078 * S, 0.092 * S, 0.056 * S, 0.016 * S, 2, 2.4);
    const hipPouch = markNamedPart(makeMesh('hip_relic_pouch_r', pouchGeo, matLeather));
    hipPouch.position.set(-(pelvisW * 0.5 + 0.024 * S), 0.045 * S, -0.032 * S);
    hipPouch.rotation.y = -0.35;
    trunk.hipsPivot.add(hipPouch);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.014 * S, 0.005 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp_r', pouchClaspGeo, matBrass);
    pouchClasp.position.set(-(pelvisW * 0.5 + 0.052 * S), 0.048 * S, -0.024 * S);
    trunk.hipsPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const frogGeo = makeRoundedBox(0.042 * S, 0.084 * S, 0.048 * S, 0.010 * S, 2, 2.4);
    const hipFrog = makeMesh('hip_sheath_frog_l', frogGeo, matBrass);
    hipFrog.position.set(pelvisW * 0.5 + 0.016 * S, 0.042 * S, -0.016 * S);
    trunk.hipsPivot.add(hipFrog);
    frogGeo.dispose();

    const tabardPivot = makeBonePivot('tabard_pivot', trunk.hipsPivot, [0, 0.055 * S, pelvisW * 0.34], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 12] }
    });
    const tabardGeo = makeSubdividedSheet(0.115 * S, 0.30 * S, 0.012 * S, {
        segX: 5, segY: 8, topWidthRatio: 0.88, bottomWidthRatio: 1.14, curveZ: 0.018 * S, wrapCurvX: 0.8, centered: false
    });
    bindAutoSkinByAxis('front_relic_tabard', tabardGeo, matCloth, {
        boneCount: 2, bonePrefix: 'tabard', axis: 'y', invert: true, pinRoot: true, parent: tabardPivot
    });
    tabardGeo.dispose();

    const backY = trunk.toUpperTorsoY(L.torsoH * 0.62);
    const backAnchorZ = -(L.torsoD * 0.5 + 0.014 * S);
    const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S * Math.min(1.12, buildWidth), 0.22 * S, L.backPackD, 0.024 * S, 2, 2.4), 0.10);
    const backPack = markNamedPart(makeMesh('back_escapement_housing', packGeo, matBrass));
    backPack.position.set(0, backY, backAnchorZ - L.backPackD * 0.34);
    trunk.upperTorsoHost.add(backPack);
    packGeo.dispose();

    const backCorePlateGeo = makeRoundedBox(0.15 * S, 0.15 * S, 0.024 * S, 0.010 * S, 2, 2.4);
    const backCorePlate = makeMesh('back_escapement_plate', backCorePlateGeo, matIron);
    backCorePlate.position.set(0, backY, backAnchorZ - L.backPackD * 0.78);
    trunk.upperTorsoHost.add(backCorePlate);
    backCorePlateGeo.dispose();

    const escapementPivot = mountPivotAtLocal('escapement_cog_pivot', trunk.upperTorsoHost, [0, backY, backAnchorZ - L.backPackD * 0.94], {
        role: 'clockwork_gear', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 16, spinAxis: 'z' }
    });
    const mainCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rBackCog, L.rBackCog * 0.74, 0.44), 0.018 * S, 0.003 * S, { axis: 'z' }), 0.12);
    escapementPivot.add(markNamedPart(makeMesh('back_escapement_cog', mainCogGeo, matBrass)));
    mainCogGeo.dispose();

    const keyStemGeo = new THREE.CylinderGeometry(0.012 * S, 0.014 * S, 0.044 * S, 10);
    const keyStem = makeMesh('back_winding_stem', keyStemGeo, matIron);
    keyStem.rotation.x = Math.PI * 0.5;
    keyStem.position.set(0, 0, -0.024 * S);
    escapementPivot.add(keyStem);

    for (const sgn of [-1, 1]) {
        const bowGeo = new THREE.TorusGeometry(0.026 * S, 0.0075 * S, 8, 16);
        const bow = makeMesh(`back_winding_bow_${sgn > 0 ? 'l' : 'r'}`, bowGeo, matBrass);
        bow.position.set(sgn * 0.024 * S, 0, -0.044 * S);
        escapementPivot.add(bow);
    }

    const subCogGeo = makeBeveledExtrude(makeCogPoints(9, 0.044 * S, 0.031 * S, 0.45), 0.014 * S, 0.0025 * S, { axis: 'z' });
    const subCog = makeMesh('back_sub_gear', subCogGeo, matIron);
    subCog.position.set(0.072 * S, backY + 0.072 * S, backAnchorZ - L.backPackD * 0.82);
    trunk.upperTorsoHost.add(subCog);
    subCogGeo.dispose();

    const rVial = 0.024 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const vx = sgn * (0.105 * S * Math.min(1.12, buildWidth));
        const vz = backAnchorZ - L.backPackD * 0.36;
        const vialCoreGeo = new THREE.CylinderGeometry(rVial * 0.62, rVial * 0.62, 0.13 * S, 10);
        const vialCore = makeMesh(`back_vial_core_${side}`, vialCoreGeo, matCore, false);
        vialCore.position.set(vx, backY, vz);
        trunk.upperTorsoHost.add(vialCore);

        const vialGlassGeo = new THREE.CylinderGeometry(rVial, rVial, 0.145 * S, 12);
        const vialGlass = makeMesh(`back_vial_glass_${side}`, vialGlassGeo, matGlass, false);
        vialGlass.position.set(vx, backY, vz);
        trunk.upperTorsoHost.add(vialGlass);

        for (const capSgn of [-1, 1]) {
            const capGeo = new THREE.CylinderGeometry(rVial * 1.18, rVial * 1.18, 0.024 * S, 12);
            const cap = makeMesh(`back_vial_cap_${side}_${capSgn > 0 ? 'top' : 'bot'}`, capGeo, matBrass);
            cap.position.set(vx, backY + capSgn * 0.078 * S, vz);
            trunk.upperTorsoHost.add(cap);
        }
        makeStrutBetween(`back_vial_brace_${side}`, [sgn * 0.068 * S, backY, vz + 0.01 * S], [vx, backY, vz], 0.010 * S, matIron, {
            embed: 0.012 * S, parent: trunk.upperTorsoHost
        });
    }

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: coreHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
        const blushGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
        blushGeo.scale(1.4, 0.72, 0.32);
        const blush = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: 0.001 * S
        });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const headCenterY = L.headH * 0.46;
    if (headgearStyle === 'visor_helm') {
        const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, { underHelmet: true });
        hair.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hair.group);

        const helmCfg = {
            style: 'combat_helm', expand: 1.07, crownExpand: 1.10, sideExpand: 1.08, backExpand: 1.08,
            wallThick: 0.018 * S, faceOpenHalfWDeg: 56, faceTopElevDeg: 26, faceBotElevDeg: -22,
            browPeak: 0.018 * S, crownRidge: 0.022 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.10);
        const helmMesh = markNamedPart(makeMesh('relic_combat_helm', helmGeo, matPlate));
        helmMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorPivotLocal = [0, 0.042 * S, 0.012 * S];
        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [0, headCenterY + visorPivotLocal[1], visorPivotLocal[2]], {
            role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 0] }
        });
        const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', { rot: [nightMode ? 0 : -0.34, 0, 0] });
        const visorGeo = bakeConvexEdgeHighlight(makeHelmetVisor(L.headH, {
            ...helmCfg, visorStyle: 'combat_goggle', pivotOrigin: visorPivotLocal
        }), 0.12);
        visorOffset.add(markNamedPart(makeMesh('relic_helm_visor', visorGeo, matBrass)));
        visorGeo.dispose();

        const crestPts = [
            evalVinylHeadPoint(L.headH, 0, 56, 0.026 * S),
            evalVinylHeadPoint(L.headH, 0, 82, 0.046 * S),
            evalVinylHeadPoint(L.headH, 180, 68, 0.044 * S),
            evalVinylHeadPoint(L.headH, 180, 34, 0.028 * S)
        ];
        const crestGeo = makeTaperedTube(crestPts, [0.014 * S, 0.022 * S, 0.020 * S, 0.010 * S], 14, 8, {
            profile: 'blade_lock', aspect: 1.5, widthHint: [1, 0, 0]
        });
        const crestMesh = makeMesh('helm_brass_crest', crestGeo, matBrass);
        crestMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();

        for (const sgn of [-1, 1]) {
            const earPt = evalVinylHeadPoint(L.headH, sgn * 90, 4, 0.020 * S);
            const earCogGeo = makeBeveledExtrude(makeCogPoints(8, 0.036 * S, 0.025 * S, 0.45), 0.014 * S, 0.002 * S, { axis: 'x' });
            const earCog = makeMesh(`helm_ear_cog_${sgn > 0 ? 'l' : 'r'}`, earCogGeo, matBrass);
            earCog.position.set(earPt[0], headCenterY + earPt[1], earPt[2]);
            trunk.headPivot.add(earCog);
            earCogGeo.dispose();
        }
    } else if (headgearStyle === 'open_circlet') {
        const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, { hasAhoge: true });
        hair.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hair.group);

        const circPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -150 + (i / 16) * 300;
            circPts.push(evalVinylHeadPoint(L.headH, az, 26, 0.022 * S));
        }
        const circGeo = makeTaperedTube(circPts, 0.012 * S, 20, 8, { profile: 'd_trim', aspect: 1.3 });
        const circMesh = markNamedPart(makeMesh('relic_brass_circlet', circGeo, matBrass));
        circMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(circMesh);
        circGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 30, 0.028 * S);
        const browGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0));
        const browGem = makeMesh('circlet_relic_gem', browGemGeo, matCore, false);
        browGem.position.set(browPt[0], headCenterY + browPt[1], browPt[2]);
        trunk.headPivot.add(browGem);

        const pinPt = evalVinylHeadPoint(L.headH, 82, 24, 0.024 * S);
        const pinCogGeo = makeBeveledExtrude(makeCogPoints(8, 0.034 * S, 0.024 * S, 0.46), 0.010 * S, 0.002 * S, { axis: 'x' });
        const pinCog = makeMesh('circlet_side_cog_l', pinCogGeo, matBrass);
        pinCog.position.set(pinPt[0], headCenterY + pinPt[1], pinPt[2]);
        trunk.headPivot.add(pinCog);
        pinCogGeo.dispose();
    } else {
        const helmCfg = {
            style: 'eva_helmet', expand: 1.09, crownExpand: 1.12, sideExpand: 1.09, backExpand: 1.09,
            wallThick: 0.020 * S, faceOpenHalfWDeg: 52, faceTopElevDeg: 30, faceBotElevDeg: -28
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('relic_sealed_helm', helmGeo, matPlate));
        helmMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorGeo = bakeConvexEdgeHighlight(makeHelmetVisor(L.headH, {
            ...helmCfg, visorStyle: 'tactical_armored'
        }), 0.12);
        const visorMesh = markNamedPart(makeMesh('relic_sealed_visor', visorGeo, matCore));
        visorMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();

        const haloGeo = makeBeveledExtrude(makeCogPoints(12, 0.088 * S, 0.068 * S, 0.40), 0.012 * S, 0.002 * S, { axis: 'z' });
        const haloMesh = makeMesh('sealed_helm_halo_cog', haloGeo, matBrass);
        haloMesh.position.set(0, headCenterY + L.headH * 0.44, -0.055 * S);
        trunk.headPivot.add(haloMesh);
        haloGeo.dispose();

        for (const sgn of [-1, 1]) {
            const earPt = evalVinylHeadPoint(L.headH, sgn * 90, 4, 0.022 * S);
            const earCogGeo = makeBeveledExtrude(makeCogPoints(8, 0.040 * S, 0.028 * S, 0.45), 0.016 * S, 0.002 * S, { axis: 'x' });
            const earCog = makeMesh(`sealed_ear_cog_${sgn > 0 ? 'l' : 'r'}`, earCogGeo, matBrass);
            earCog.position.set(earPt[0], headCenterY + earPt[1], earPt[2]);
            trunk.headPivot.add(earCog);
            earCogGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCloth, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const upperCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.18, yEndFrac: 0.82, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.005 * S
        });
        arm.upperAttachFrame.add(makeMesh(`rerebrace_${side}`, upperCuffGeo, matPlate));
        upperCuffGeo.dispose();

        const bracerGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.10, yEndFrac: 0.88, clearance: 0.015 * S, flareTop: 0.014 * S, flareBot: 0.006 * S
        }), 0.10);
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`gauntlet_bracer_${side}`, bracerGeo, matPlate)));
        bracerGeo.dispose();

        const elbowGeo = makeRoundedBox(0.056 * S, 0.050 * S, 0.032 * S, 0.012 * S, 2, 2.4);
        const elbowCouter = makeMesh(`elbow_couter_${side}`, elbowGeo, matBrass);
        elbowCouter.position.set(sgn * 0.036 * S, -0.010 * S, -0.022 * S);
        arm.lowerAttachFrame.add(elbowCouter);
        elbowGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matBrass, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 45] } : { z: [-45, 10] }
            });
            const pW = 0.135 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.145 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matPlate));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pCogGeo = makeBeveledExtrude(makeCogPoints(8, 0.032 * S, 0.022 * S, 0.45), 0.012 * S, 0.002 * S, { axis: 'x' });
            const pCog = makeMesh(`pauldron_cog_${side}`, pCogGeo, matBrass);
            pCog.position.set(sgn * (pW * 0.64), 0.010 * S, 0);
            pPivot.add(pCog);
            pCogGeo.dispose();

            if (pauldronsTier >= 3) {
                const flangeGeo = makeRoundedBox(0.022 * S, 0.072 * S, 0.115 * S, 0.006 * S, 2, 2.4);
                const flange = makeMesh(`pauldron_flange_${side}`, flangeGeo, matBrass);
                flange.position.set(sgn * 0.018 * S, 0.072 * S, 0);
                flange.rotation.z = -sgn * 0.18;
                pPivot.add(flange);
                flangeGeo.dispose();

                const studGeo = makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0));
                const stud = makeMesh(`pauldron_stud_${side}`, studGeo, matCore, false);
                stud.position.set(sgn * (pW * 0.70), 0.010 * S, 0);
                pPivot.add(stud);
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-24, 24], y: [-12, 12], z: [-14, 14] }
        });
        registerJoint(leg.lowerBone, {
            ...leg.jointSpecs.lower,
            limitsDeg: { x: [0, 90] }
        });

        const cuisseGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.16, yEndFrac: 0.78, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        leg.upperAttachFrame.add(makeMesh(`thigh_cuisse_${side}`, cuisseGeo, matPlate));
        cuisseGeo.dispose();

        const poleynGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.076 * S, 0.072 * S, 0.018 * S, 2.2 / (0.076 * S), 1.4 / (0.072 * S), { oval: 0.65 }), 0.12);
        const poleyn = makeMesh(`knee_poleyn_${side}`, poleynGeo, matBrass);
        poleyn.position.set(0, -0.012 * S, 0.058 * S);
        leg.lowerAttachFrame.add(poleyn);
        poleynGeo.dispose();

        const greaveGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.62, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        }), 0.10);
        leg.lowerAttachFrame.add(markNamedPart(makeMesh(`shin_greave_${side}`, greaveGeo, matPlate)));
        greaveGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matIron, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, backY, backAnchorZ - L.backPackD - 0.024 * S], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD + L.backPackD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.5 + 0.036 * S, 0.042 * S, -0.016 * S], [0.42, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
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