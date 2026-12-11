// Asset: obsidian_longbow | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi obsidian recurve longbow with faceted volcanic limbs, riser runes, core crystal, sliding string nock & skinned tassel.

export const meta = {
    id: 'obsidian_longbow',
    name: 'Obsidian Longbow',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'energy_core', 'bow_draw'],
    sceneTags: ['weapon', 'bow', 'longbow', 'obsidian', 'ranger', 'volcanic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowHeight: { type: 'number', group: 'proportion', default: 1.42, min: 1.16, max: 1.68, step: 0.08 },
        limbStyle: { type: 'select', group: 'structure', default: 'spined', options: ['clean', 'spined', 'winged'] },
        hasGripTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Volcanic Obsidian Longbow', values: { rarity: 'legendary', accentColor: '', bowHeight: 1.42, limbStyle: 'spined', hasGripTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Shadow Recurve Shortbow', values: { rarity: 'rare', accentColor: '', bowHeight: 1.16, limbStyle: 'clean', hasGripTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Greatbow', values: { rarity: 'legendary', accentColor: '', bowHeight: 1.68, limbStyle: 'winged', hasGripTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Magma Rift Nightbow', values: { rarity: 'epic', accentColor: '#FF5E1A', bowHeight: 1.48, limbStyle: 'spined', hasGripTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Aegis Winged Longbow', values: { rarity: 'epic', accentColor: '#A371F7', bowHeight: 1.36, limbStyle: 'winged', hasGripTassel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['obsidian_quiver_pack', 'volcanic_ranger_arrow', 'golden_vinyl_ranger', 'obsidian_shadow_dagger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLoftSurface, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowHeight = clamp(options.bowHeight, 1.16, 1.68, 1.42);
    const limbStyle = pick(options.limbStyle, ['clean', 'spined', 'winged'], 'spined');
    const hasGripTassel = options.hasGripTassel !== undefined ? Boolean(options.hasGripTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bowHeight, limbStyle, hasGripTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { obsidian: '#252936', hardware: '#8E99A8', iron: '#353C4A', grip: '#4A3628', cloth: '#2F6FD6', string: '#C6CED8', glow: '#00E5FF' },
        epic: { obsidian: '#1E1A2B', hardware: '#7862A0', iron: '#2A2538', grip: '#3A2838', cloth: '#8B4CE6', string: '#D0C4E8', glow: '#A371F7' },
        legendary: { obsidian: '#1A1C24', hardware: '#D4A24C', iron: '#2E323D', grip: '#5A3A22', cloth: '#C93B4B', string: '#E2D2B5', glow: '#FF6B24' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bowH = bowHeight * S;
    const recurveZ = (0.22 + (bowHeight - 1.16) * 0.14) * S;
    const tipZ = 0.015 * S - recurveZ;

    const L = strictLayout({
        S,
        bowH,
        halfH: bowH * 0.5,
        riserHalfH: 0.185 * S,
        riserThickX: 0.056 * S,
        gripLen: 0.21 * S,
        rGrip: 0.024 * S,
        recurveZ,
        tipZ,
        stringZ: tipZ,
        drawStroke: 0.28 * S,
        rString: 0.0055 * S,
        rRivet: 0.0095 * S,
        rCore: 0.026 * S,
        muzzleZ: 0.115 * S
    });

    const matObsidian = makeMat('mat_bow_obsidian', 'stone_mineral', {
        color: pal.obsidian, roughness: 0.16, metalness: 0.18, hdrClearcoat: 0.75, hdrClearcoatRoughness: 0.12,
        weathering: roleProfile.weatheringPreset
    });
    const matHardware = makeMat('mat_bow_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_bow_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_bow_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_bow_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matString = makeMat('mat_bow_string', 'secondary_trim', {
        color: pal.string, roughness: 0.76, metalness: 0.04, microKind: 'cloth'
    });
    const matGem = makeMat('mat_bow_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.09, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bow_obsidian) matByName.mat_bow_obsidian.color.set(p.obsidian);
        if (matByName.mat_bow_hardware) matByName.mat_bow_hardware.color.set(p.hardware);
        if (matByName.mat_bow_iron) matByName.mat_bow_iron.color.set(p.iron);
        if (matByName.mat_bow_grip) matByName.mat_bow_grip.color.set(p.grip);
        if (matByName.mat_bow_cloth) matByName.mat_bow_cloth.color.set(p.cloth);
        if (matByName.mat_bow_string) matByName.mat_bow_string.color.set(p.string);
        if (matByName.mat_bow_emissive) {
            matByName.mat_bow_emissive.color.set(g);
            setDayEmissive(matByName.mat_bow_emissive, g, 0.35);
            setNightEmissive(matByName.mat_bow_emissive, g, 1.50);
        }
    });

    const evalLimbPoint = (sy, t) => {
        const y0 = L.riserHalfH - 0.022 * S;
        const y = sy * (y0 + t * (L.halfH - y0));
        const z = 0.015 * S + 0.042 * S * Math.sin(t * Math.PI) - L.recurveZ * Math.pow(t, 1.55);
        return [0, y, z];
    };

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matHardware, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'bow_grip'
    });
    gripRes.group.position.set(0, 0, 0);
    animGroup.add(markNamedPart(gripRes.group));

    const riserPts = [
        [-0.036 * S, -L.riserHalfH],
        [0.056 * S, -L.riserHalfH + 0.020 * S],
        [0.078 * S, -0.095 * S],
        [0.044 * S, -0.052 * S],
        [0.038 * S, 0.048 * S],
        [0.088 * S, 0.088 * S],
        [0.072 * S, L.riserHalfH - 0.018 * S],
        [-0.034 * S, L.riserHalfH],
        [-0.044 * S, 0.092 * S],
        [-0.028 * S, 0.0],
        [-0.042 * S, -0.092 * S]
    ];
    const riserGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(riserPts, L.riserThickX, 0.009 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.14);
    const riserMesh = markNamedPart(makeMesh('bow_riser_core', riserGeo, matIron));
    animGroup.add(riserMesh);
    riserGeo.dispose();

    const arrowGuardPts = [
        [0.030 * S, 0.032 * S],
        [0.096 * S, 0.040 * S],
        [0.104 * S, 0.072 * S],
        [0.074 * S, 0.135 * S],
        [0.046 * S, 0.125 * S],
        [0.072 * S, 0.068 * S],
        [0.034 * S, 0.054 * S]
    ];
    const arrowGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(arrowGuardPts, L.riserThickX * 0.74, 0.007 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.14);
    const arrowGuardMesh = markNamedPart(makeMesh('bow_arrow_shelf_guard', arrowGuardGeo, matHardware));
    animGroup.add(arrowGuardMesh);
    arrowGuardGeo.dispose();

    const sightBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.020 * S, 0.024 * S, 0.005 * S, 2, 2.4));
    const sightBracket = makeMesh('bow_sight_bracket', sightBracketGeo, matHardware);
    sightBracket.position.set(L.riserThickX * 0.5 + 0.014 * S, 0.078 * S, 0.058 * S);
    animGroup.add(sightBracket);
    sightBracketGeo.dispose();

    const sightRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0045 * S, 8, 16);
    const sightRing = markNamedPart(makeMesh('bow_asymmetric_sight_ring', sightRingGeo, matHardware));
    sightRing.position.set(L.riserThickX * 0.5 + 0.036 * S, 0.078 * S, 0.066 * S);
    animGroup.add(sightRing);
    sightRingGeo.dispose();

    const sightPinGeo = new THREE.SphereGeometry(0.005 * S, 8, 6);
    const sightPin = makeMesh('bow_sight_glow_pin', sightPinGeo, matGem, false);
    sightPin.position.set(L.riserThickX * 0.5 + 0.036 * S, 0.078 * S, 0.066 * S);
    animGroup.add(sightPin);
    sightPinGeo.dispose();

    const runeDecalMat = makeCanvasDecal('mat_bow_riser_rune', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.obsidian;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hardware;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.74, h * 0.36);
        ctx2d.lineTo(w * 0.5, h * 0.50);
        ctx2d.lineTo(w * 0.74, h * 0.64);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.26, h * 0.64);
        ctx2d.lineTo(w * 0.5, h * 0.50);
        ctx2d.lineTo(w * 0.26, h * 0.36);
        ctx2d.closePath();
        ctx2d.stroke();
    }, {
        width: 256, height: 256, roughness: 0.26, metalness: 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    for (const sx of [-1, 1]) {
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.082 * S, 0.048 * S, 0.004 * S, 2, 2.4));
        const plate = makeMesh(`bow_riser_plate_${sx > 0 ? 'l' : 'r'}`, plateGeo, matObsidian);
        plate.position.set(sx * (L.riserThickX * 0.5 + 0.002 * S), -0.115 * S, 0.008 * S);
        animGroup.add(plate);
        plateGeo.dispose();

        mountSurfaceDecal(`bow_riser_rune_${sx > 0 ? 'l' : 'r'}`, plate, runeDecalMat, [0.036 * S, 0.068 * S], {
            face: sx > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    const coreBezelGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.007 * S, 8, 12);
    const coreBezel = makeMesh('bow_core_bezel', coreBezelGeo, matHardware);
    coreBezel.position.set(0, 0.132 * S, 0.022 * S);
    coreBezel.rotation.y = Math.PI * 0.5;
    animGroup.add(coreBezel);
    coreBezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0.132 * S, 0.022 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.16);
    corePivot.add(makeMesh('bow_obsidian_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const limbHexProfile = [
        [0.0, 1.0],
        [0.82, 0.42],
        [0.92, -0.35],
        [0.0, -0.95],
        [-0.92, -0.35],
        [-0.82, 0.42]
    ];

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const tipAnchors = {};

    for (const sy of [1, -1]) {
        const tag = sy > 0 ? 'upper' : 'lower';

        const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.048 * S, -0.028 * S], [0.068 * S, -0.032 * S],
            [0.056 * S, 0.032 * S], [-0.044 * S, 0.026 * S]
        ], L.riserThickX * 1.18, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
        const collar = markNamedPart(makeMesh(`bow_collar_${tag}`, collarGeo, matHardware));
        collar.position.set(0, sy * (L.riserHalfH + 0.006 * S), 0.012 * S);
        animGroup.add(collar);
        collarGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`bow_collar_rivet_${tag}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matObsidian);
            riv.position.set(sx * (L.riserThickX * 0.62), sy * (L.riserHalfH + 0.006 * S), 0.028 * S);
            animGroup.add(riv);
        }

        const pathPts = [];
        for (let i = 0; i <= 10; i++) {
            pathPts.push(evalLimbPoint(sy, i / 10));
        }

        const limbGeo = bakeConvexEdgeHighlight(makeFaceted(makeLoftSurface(pathPts, [
            { t: 0.0, profile: limbHexProfile, scaleX: 0.031 * S, scaleY: 0.045 * S },
            { t: 0.25, profile: limbHexProfile, scaleX: 0.036 * S, scaleY: 0.052 * S },
            { t: 0.62, profile: limbHexProfile, scaleX: 0.026 * S, scaleY: 0.038 * S },
            { t: 0.88, profile: limbHexProfile, scaleX: 0.018 * S, scaleY: 0.026 * S },
            { t: 1.0, profile: limbHexProfile, scaleX: 0.014 * S, scaleY: 0.020 * S }
        ], {
            tubularSeg: 16, radialSeg: 6, normalHint: [1, 0, 0], binormalHint: [0, 0, 1]
        })), 0.16);
        const limbMesh = markNamedPart(makeMesh(`bow_limb_${tag}`, limbGeo, matObsidian));
        animGroup.add(limbMesh);
        limbGeo.dispose();

        const ribPts = [];
        for (let i = 0; i <= 8; i++) {
            const t = 0.06 + (i / 8) * 0.86;
            const p = evalLimbPoint(sy, t);
            ribPts.push([0, p[1], p[2] - 0.022 * S * (1 - t * 0.45)]);
        }
        const ribGeo = makeTaperedTube(ribPts, [0.014 * S, 0.012 * S, 0.008 * S], 12, 6, {
            profile: 'd_trim', normalHint: [0, 0, -1]
        });
        animGroup.add(makeMesh(`bow_belly_rib_${tag}`, ribGeo, matHardware));
        ribGeo.dispose();

        const runePts = [];
        for (let i = 0; i <= 6; i++) {
            const t = 0.20 + (i / 6) * 0.56;
            const p = evalLimbPoint(sy, t);
            runePts.push([0, p[1], p[2] + 0.030 * S * (1 - t * 0.35)]);
        }
        const runeGeo = makeTaperedTube(runePts, [0.006 * S, 0.009 * S, 0.005 * S], 10, 6, {
            profile: 'round'
        });
        animGroup.add(makeMesh(`bow_limb_vein_${tag}`, runeGeo, matGem, false));
        runeGeo.dispose();

        if (limbStyle === 'spined') {
            const spineSpecs = [
                { t: 0.28, len: 0.072 * S, h: 0.064 * S, thick: 0.022 * S },
                { t: 0.52, len: 0.062 * S, h: 0.056 * S, thick: 0.018 * S },
                { t: 0.74, len: 0.048 * S, h: 0.044 * S, thick: 0.014 * S }
            ];
            for (const [idx, sp] of spineSpecs.entries()) {
                const p = evalLimbPoint(sy, sp.t);
                const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude([
                    [-0.012 * S, -sp.h * 0.55],
                    [sp.len, sy * sp.h * 0.25],
                    [sp.len * 0.35, sy * sp.h * 0.75],
                    [-0.014 * S, sy * sp.h * 0.48]
                ], sp.thick, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 })), 0.16);
                const shard = makeMesh(`bow_obsidian_spine_${tag}_${idx + 1}`, shardGeo, matObsidian);
                shard.position.set(0, p[1], p[2] + 0.016 * S);
                animGroup.add(shard);
                shardGeo.dispose();
            }
        } else if (limbStyle === 'winged') {
            const pWing = evalLimbPoint(sy, 0.24);
            const wingGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude([
                [-0.025 * S, -sy * 0.075 * S],
                [0.105 * S, sy * 0.010 * S],
                [0.135 * S, sy * 0.125 * S],
                [0.045 * S, sy * 0.165 * S],
                [-0.020 * S, sy * 0.085 * S]
            ], 0.036 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 })), 0.15);
            const wing = markNamedPart(makeMesh(`bow_wing_guard_${tag}`, wingGeo, matObsidian));
            wing.position.set(0, pWing[1], pWing[2] + 0.018 * S);
            animGroup.add(wing);
            wingGeo.dispose();

            const trimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.024 * S, 0.092 * S, 0.005 * S, 2, 2.4));
            const trim = makeMesh(`bow_wing_trim_${tag}`, trimGeo, matHardware);
            trim.position.set(0, pWing[1] + sy * 0.018 * S, pWing[2] + 0.042 * S);
            animGroup.add(trim);
            trimGeo.dispose();
        }

        const tipPt = evalLimbPoint(sy, 1.0);
        tipAnchors[tag] = tipPt;

        const siyahGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.024 * S, -sy * 0.036 * S],
            [0.036 * S, -sy * 0.012 * S],
            [0.044 * S, sy * 0.048 * S],
            [0.008 * S, sy * 0.068 * S],
            [-0.026 * S, sy * 0.024 * S]
        ], 0.032 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
        const siyah = markNamedPart(makeMesh(`bow_siyah_tip_${tag}`, siyahGeo, matHardware));
        siyah.position.set(0, tipPt[1], tipPt[2]);
        animGroup.add(siyah);
        siyahGeo.dispose();

        const nockRingGeo = new THREE.TorusGeometry(0.014 * S, 0.0045 * S, 6, 12);
        const nockRing = makeMesh(`bow_nock_ring_${tag}`, nockRingGeo, matIron);
        nockRing.position.set(0, tipPt[1] - sy * 0.004 * S, tipPt[2] - 0.006 * S);
        nockRing.rotation.y = Math.PI * 0.5;
        animGroup.add(nockRing);
        nockRingGeo.dispose();
    }
    rivetGeo.dispose();

    const stringNockPivot = markNamedPart(mountPivotAtLocal('string_nock_pivot', animGroup, [0, 0, L.stringZ], {
        role: 'bow_string_nock', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
        limitsMeters: { z: [-L.drawStroke, 0] }, defaultOpenRatio: 0
    }));

    const servingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.072 * S, 0.016 * S, 0.005 * S, 2, 2.5));
    stringNockPivot.add(makeMesh('bow_string_serving', servingGeo, matHardware));
    servingGeo.dispose();

    const nockBeadGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    stringNockPivot.add(makeMesh('bow_nock_glow_bead', nockBeadGeo, matGem, false));
    nockBeadGeo.dispose();

    for (const sy of [1, -1]) {
        const tag = sy > 0 ? 'upper' : 'lower';
        const anchor = tipAnchors[tag];
        const strGeo = makeTaperedTube([
            [0, anchor[1], anchor[2]],
            [0, anchor[1] * 0.5, L.stringZ],
            [0, 0, L.stringZ]
        ], L.rString, 10, 6, { profile: 'round' });
        animGroup.add(makeMesh(`bow_string_${tag}`, strGeo, matString, false));
        strGeo.dispose();
    }

    if (hasGripTassel) {
        const charmRingGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
        const charmRing = makeMesh('bow_tassel_ring', charmRingGeo, matHardware);
        charmRing.position.set(0, -L.riserHalfH - 0.016 * S, 0.042 * S);
        charmRing.rotation.y = Math.PI * 0.5;
        animGroup.add(charmRing);
        charmRingGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -L.riserHalfH - 0.022 * S, 0.042 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('bow_ranger_tassel', [
            [0, 0, 0],
            [0.006 * S, -0.068 * S, 0.008 * S],
            [0.012 * S, -0.142 * S, 0.014 * S]
        ], [0.014 * S, 0.022 * S, 0.007 * S], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', stringNockPivot, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, 0.055 * S, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}