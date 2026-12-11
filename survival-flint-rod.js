// Asset: survival_flint_rod | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
// Chunky vinyl-chibi survival ferrocerium flint rod with bolster guard, serrated striker, ember core, and skinned paracord lanyard.

export const meta = {
    id: 'survival_flint_rod',
    name: 'Survival Flint Rod',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'firestarter_tool', 'energy_core'],
    sceneTags: ['tool', 'flint', 'firesteel', 'survival', 'camping', 'ranger', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'bushcraft', options: ['bushcraft', 'tactical', 'expedition'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rodLength: { type: 'number', group: 'proportion', default: 0.30, min: 0.22, max: 0.40, step: 0.04 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.13, min: 0.09, max: 0.18, step: 0.02 },
        attachmentKit: { type: 'select', group: 'structure', default: 'full_kit', options: ['bare', 'lanyard_only', 'full_kit'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Bushcraft Firesteel',
            values: { finish: 'bushcraft', accentColor: '', rodLength: 0.30, guardWidth: 0.13, attachmentKit: 'full_kit', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Striker',
            values: { finish: 'tactical', accentColor: '', rodLength: 0.22, guardWidth: 0.09, attachmentKit: 'bare', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Expedition Torch Rod',
            values: { finish: 'expedition', accentColor: '', rodLength: 0.40, guardWidth: 0.18, attachmentKit: 'full_kit', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Ember Strike Glow',
            values: { finish: 'bushcraft', accentColor: '#FF9E2C', rodLength: 0.34, guardWidth: 0.13, attachmentKit: 'full_kit', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Ranger Lanyard Rod',
            values: { finish: 'tactical', accentColor: '#00E5FF', rodLength: 0.26, guardWidth: 0.15, attachmentKit: 'lanyard_only', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['bushcraft_camp_lantern', 'ranger_hatchet', 'survival_canteen_flask', 'campfire_hearth_kit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeFaceted,
        makeSkinnedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['bushcraft', 'tactical', 'expedition'], 'bushcraft');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rodLength = clamp(options.rodLength, 0.22, 0.40, 0.30);
    const guardWidth = clamp(options.guardWidth, 0.09, 0.18, 0.13);
    const attachmentKit = pick(options.attachmentKit, ['bare', 'lanyard_only', 'full_kit'], 'full_kit');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, rodLength, guardWidth, attachmentKit, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags,
        rarity: finish === 'expedition' ? 'epic' : 'rare'
    });

    const PALETTES = {
        bushcraft: {
            flint: '#363B42', wood: '#9C6B3F', grip: '#5A3A22', brass: '#D4A24C',
            steel: '#B8C4D0', cord: '#C93B4B', ember: '#FF9E2C'
        },
        tactical: {
            flint: '#2C3138', wood: '#48505A', grip: '#323842', brass: '#8E99A8',
            steel: '#C4D0DC', cord: '#3B8C5A', ember: '#00E5FF'
        },
        expedition: {
            flint: '#3A3E46', wood: '#7C4D2B', grip: '#4A2E1B', brass: '#E0AE54',
            steel: '#CFD9E4', cord: '#D96B27', ember: '#FF6B2B'
        }
    };
    const pal = PALETTES[finish] || PALETTES.bushcraft;
    const emberHex = resolveHex(accentColor, pal.ember);

    const hasLanyard = attachmentKit === 'lanyard_only' || attachmentKit === 'full_kit';
    const hasStriker = attachmentKit === 'full_kit';

    const L = strictLayout({
        S,
        gripLen: 0.175 * S,
        rGrip: 0.024 * S,
        guardW: guardWidth * S,
        guardThickX: 0.056 * S,
        rBolster: 0.036 * S,
        bolsterH: 0.044 * S,
        rodLen: rodLength * S,
        rRod: 0.020 * S,
        rTip: 0.015 * S,
        strikerLen: Math.min(rodLength * 0.64, 0.21) * S,
        strikerW: 0.042 * S,
        strikerThickX: 0.014 * S,
        hasLanyard: hasLanyard ? 1 : 0,
        hasStriker: hasStriker ? 1 : 0
    });

    const matFlint = makeMat('mat_flint_rod', 'stone_mineral', {
        color: pal.flint, roughness: 0.76, metalness: 0.18, hdrMetalness: 0.34,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_flint_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_flint_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_flint_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matSteel = makeMat('mat_flint_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matCord = makeMat('mat_flint_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matEmber = makeMat('mat_flint_ember', 'emissive_core', {
        color: emberHex, roughness: 0.10, metalness: 0.12,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.32,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.bushcraft;
        const g = rHex(applied.accentColor, p.ember);
        if (matByName.mat_flint_rod) matByName.mat_flint_rod.color.set(p.flint);
        if (matByName.mat_flint_wood) matByName.mat_flint_wood.color.set(p.wood);
        if (matByName.mat_flint_grip) matByName.mat_flint_grip.color.set(p.grip);
        if (matByName.mat_flint_brass) matByName.mat_flint_brass.color.set(p.brass);
        if (matByName.mat_flint_steel) matByName.mat_flint_steel.color.set(p.steel);
        if (matByName.mat_flint_cord) matByName.mat_flint_cord.color.set(p.cord);
        if (matByName.mat_flint_ember) {
            matByName.mat_flint_ember.color.set(g);
            setDayEmissive(matByName.mat_flint_ember, g, 0.32);
            setNightEmissive(matByName.mat_flint_ember, g, 1.55);
        }
    });

    // 1. Ergonomic Sculpted Handle (grip-center strictly at [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip(
        { grip: matGrip, metal: matBrass, gem: matEmber },
        { scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'flint_handle' }
    );
    animGroup.add(markNamedPart(gripRes.group));

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.gripLen * 0.62, L.rGrip * 1.48, 0.006 * S, 2, 2.4));
    const gripRivGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`handle_scale_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matWood);
        cheek.position.set(sx * (L.rGrip * 0.88), 0, 0);
        animGroup.add(cheek);
        for (const ry of [-0.032 * S, 0.032 * S]) {
            const riv = makeMesh(`handle_rivet_${sx > 0 ? 'l' : 'r'}_${ry > 0 ? 't' : 'b'}`, gripRivGeo, matBrass);
            riv.position.set(sx * (L.rGrip * 0.88 + 0.007 * S), ry, 0);
            animGroup.add(riv);
        }
    }
    cheekGeo.dispose();
    gripRivGeo.dispose();

    // 2. Sculpted Brass Bolster & Oversized Spark-Shield Guard
    const guardY = gripRes.topY + 0.018 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.014 * S], [-hw * 0.72, -0.018 * S], [0, -0.026 * S],
        [hw * 0.72, -0.018 * S], [hw, 0.014 * S], [hw * 0.84, 0.032 * S],
        [hw * 0.34, 0.022 * S], [0, 0.034 * S], [-hw * 0.34, 0.022 * S], [-hw * 0.84, 0.032 * S]
    ], L.guardThickX, 0.009 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('flint_spark_guard', guardGeo, matBrass));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const bolsterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBolster * 0.88, 0], [L.rBolster, L.bolsterH * 0.25],
        [L.rBolster * 0.94, L.bolsterH * 0.78], [L.rRod * 1.32, L.bolsterH], [0, L.bolsterH]
    ], 16), 0.12);
    const bolsterMesh = markNamedPart(makeMesh('flint_bolster_ferrule', bolsterGeo, matBrass));
    bolsterMesh.position.set(0, guardY + 0.018 * S, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const collarBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.82, 0.048 * S, L.rBolster * 1.85, 0.009 * S, 2, 2.45));
    const collarBox = markNamedPart(makeMesh('flint_bolster_collar', collarBoxGeo, matSteel));
    collarBox.position.set(0, guardY + 0.028 * S, 0);
    animGroup.add(collarBox);
    collarBoxGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.68, 0.030 * S, 0.028 * S, 0.008 * S, 2, 2.5));
    const studGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`guard_bumper_${sz > 0 ? 'f' : 'b'}`, capGeo, matSteel);
        cap.position.set(0, guardY + 0.014 * S, sz * (hw - 0.008 * S));
        animGroup.add(cap);
        for (const sx of [-1, 1]) {
            const stud = makeMesh(`guard_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matSteel);
            stud.position.set(sx * (L.guardThickX * 0.50), guardY + 0.004 * S, sz * (hw * 0.54));
            animGroup.add(stud);
        }
    }
    capGeo.dispose();
    studGeo.dispose();

    const emblemMat = makeCanvasDecal('mat_flint_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.flint;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = emberHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.quadraticCurveTo(w * 0.78, h * 0.48, w * 0.5, h * 0.84);
        ctx2d.quadraticCurveTo(w * 0.22, h * 0.48, w * 0.5, h * 0.16);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.26 });
    mountSurfaceDecal('flint_bolster_emblem', collarBox, emblemMat, [0.036 * S, 0.036 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 3. Faceted Ferrocerium Flint Rod Shaft (+Y axis)
    const rodBaseY = guardY + L.bolsterH + 0.006 * S;
    const rodGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rRod * 1.06, 0],
        [L.rRod * 1.04, L.rodLen * 0.12],
        [L.rRod, L.rodLen * 0.86],
        [L.rTip, L.rodLen * 0.96],
        [L.rTip * 0.55, L.rodLen],
        [0, L.rodLen]
    ], 8)), 0.16);
    const rodMesh = markNamedPart(makeMesh('flint_ferro_rod', rodGeo, matFlint));
    rodMesh.position.set(0, rodBaseY, 0);
    animGroup.add(rodMesh);
    rodGeo.dispose();

    // Bright steel scraped wear strips embedded along +Z / -Z edges of the rod
    const wearStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rRod * 0.68, L.rodLen * 0.66, 0.010 * S, 0.003 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        const strip = makeMesh(`flint_scrape_edge_${sz > 0 ? 'f' : 'b'}`, wearStripGeo, matSteel);
        strip.position.set(0, rodBaseY + L.rodLen * 0.50, sz * (L.rRod * 0.82));
        animGroup.add(strip);
    }
    wearStripGeo.dispose();

    // Twin brass retention collars on lower rod
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rRod * 1.24, 0], [L.rRod * 1.28, 0.009 * S],
        [L.rRod * 1.24, 0.018 * S], [0, 0.018 * S]
    ], 12), 0.12);
    for (const [idx, yFrac] of [0.06, 0.17].entries()) {
        const band = makeMesh(`flint_collar_ring_${idx + 1}`, bandGeo, matBrass);
        band.position.set(0, rodBaseY + L.rodLen * yFrac, 0);
        animGroup.add(band);
    }
    bandGeo.dispose();

    // Chamfered tip crown collar
    const tipCrownGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rTip * 1.18, 0], [L.rTip * 1.05, 0.014 * S],
        [L.rTip * 0.62, 0.024 * S], [0, 0.024 * S]
    ], 8)), 0.15);
    const tipCrown = markNamedPart(makeMesh('flint_tip_crown', tipCrownGeo, matSteel));
    tipCrown.position.set(0, rodBaseY + L.rodLen - 0.014 * S, 0);
    animGroup.add(tipCrown);
    tipCrownGeo.dispose();

    // 4. Ember Spark Core (`core_pivot` energy core)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, rodBaseY + L.rodLen * 0.88, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)), 0.18);
    corePivot.add(makeMesh('flint_spark_core', emberGeo, matEmber, false));
    emberGeo.dispose();

    const sparkRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rRod * 1.18, 0], [L.rRod * 1.22, 0.007 * S],
        [L.rRod * 1.18, 0.014 * S], [0, 0.014 * S]
    ], 10), 0.14);
    const sparkRing = makeMesh('flint_spark_seat', sparkRingGeo, matEmber, false);
    sparkRing.position.set(0, -0.007 * S, 0);
    corePivot.add(sparkRing);
    sparkRingGeo.dispose();

    // 5. Clipped Serrated Steel Striker Scraper Assembly (`attachmentKit === 'full_kit'`)
    if (hasStriker) {
        const strikerZ = L.rBolster + 0.024 * S;
        const strikerBaseY = guardY + 0.030 * S;

        const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.036 * S, 0.044 * S, 0.007 * S, 2, 2.4));
        const clipMesh = markNamedPart(makeMesh('striker_clip_bracket', clipGeo, matBrass));
        clipMesh.position.set(0, strikerBaseY, strikerZ - 0.016 * S);
        animGroup.add(clipMesh);
        clipGeo.dispose();

        const pinGeo = makeLatheProfile([
            [0, -0.020 * S], [0.007 * S, -0.020 * S], [0.007 * S, 0.020 * S], [0, 0.020 * S]
        ], 10);
        const pinMesh = makeMesh('striker_hinge_pin', pinGeo, matSteel);
        pinMesh.rotation.z = Math.PI * 0.5;
        pinMesh.position.set(0, strikerBaseY, strikerZ - 0.006 * S);
        animGroup.add(pinMesh);
        pinGeo.dispose();

        const sLen = L.strikerLen;
        const sW = L.strikerW;
        const strikerPts = [
            [-sW * 0.45, 0],
            [sW * 0.48, 0],
            [sW * 0.52, sLen * 0.22],
            [sW * 0.36, sLen * 0.36],
            [sW * 0.50, sLen * 0.48],
            [sW * 0.36, sLen * 0.60],
            [sW * 0.50, sLen * 0.72],
            [sW * 0.34, sLen * 0.88],
            [0, sLen],
            [-sW * 0.42, sLen * 0.90],
            [-sW * 0.48, sLen * 0.20]
        ];
        const strikerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(strikerPts, L.strikerThickX, 0.004 * S, {
            axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2
        }), 0.16);
        const strikerMesh = markNamedPart(makeMesh('flint_steel_striker', strikerGeo, matSteel));
        strikerMesh.position.set(0, strikerBaseY, strikerZ + 0.008 * S);
        animGroup.add(strikerMesh);
        strikerGeo.dispose();

        const thumbPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.strikerThickX * 1.45, sLen * 0.24, sW * 0.72, 0.005 * S, 2, 2.4));
        const thumbPad = makeMesh('striker_thumb_pad', thumbPadGeo, matGrip);
        thumbPad.position.set(0, strikerBaseY + sLen * 0.16, strikerZ + 0.008 * S);
        animGroup.add(thumbPad);
        thumbPadGeo.dispose();

        const rulerMat = makeCanvasDecal('mat_striker_ruler', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#2B313A';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#E8EEF5';
            ctx2d.lineWidth = 4;
            for (let i = 1; i < 8; i++) {
                const y = (h / 8) * i;
                ctx2d.beginPath();
                ctx2d.moveTo(0, y);
                ctx2d.lineTo(i % 2 === 0 ? w * 0.45 : w * 0.28, y);
                ctx2d.stroke();
            }
            ctx2d.fillStyle = emberHex;
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText('SPARK', w * 0.48, h * 0.58, w * 0.48);
        }, { width: 128, height: 256, roughness: 0.28, metalness: 0.35 });
        mountSurfaceDecal('striker_ruler_decal', strikerMesh, rulerMat, [sW * 0.62, sLen * 0.46], {
            face: '+x', offsetUV: [0, 0.012 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
        });
    }

    // 6. Paracord Lanyard & Skinned Pommel Cord (`hasLanyard`)
    if (hasLanyard) {
        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
        const pommelRing = makeMesh('flint_pommel_ring', ringGeo, matBrass);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const beadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.012 * S, 0], [0.016 * S, 0.011 * S], [0.012 * S, 0.022 * S], [0, 0.022 * S]
        ], 10), 0.12);
        const beadMesh = makeMesh('lanyard_toggle_bead', beadGeo, matWood);
        beadMesh.position.set(0.004 * S, gripRes.pommelBottomY - 0.044 * S, -0.005 * S);
        animGroup.add(beadMesh);
        beadGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const lanyard = makeSkinnedTube('flint_paracord_lanyard', [
            [0, 0, 0],
            [0.008 * S, -0.062 * S, -0.010 * S],
            [0.015 * S, -0.132 * S, -0.016 * S]
        ], [0.009 * S, 0.011 * S, 0.007 * S], matCord, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'round'
        });
        for (const b of lanyard.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }
    }

    const tipY = rodBaseY + L.rodLen + 0.010 * S;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_flint_rod_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}