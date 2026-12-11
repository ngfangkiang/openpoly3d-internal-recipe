// Asset: ivory_hair_comb | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Heirloom carved ivory hair comb seated on a walnut-and-velvet display cradle with optional gilded filigree crown & skinned silk tassel.
export const meta = {
    id: 'ivory_hair_comb',
    name: 'Ivory Hair Comb',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'heirloom_grooming'],
    sceneTags: ['comb', 'ivory', 'hair_comb', 'heirloom', 'antique', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aged_ivory', options: ['aged_ivory', 'imperial_jade_ivory', 'ebony_gilt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        toothCount: { type: 'integer', group: 'structure', default: 15, min: 11, max: 19, step: 2 },
        hasFiligreeCrown: { type: 'boolean', group: 'structure', default: true },
        combWidth: { type: 'number', group: 'proportion', default: 0.44, min: 0.36, max: 0.54, step: 0.04 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Aged Ivory',
            values: { colorway: 'aged_ivory', accentColor: '', toothCount: 15, hasFiligreeCrown: true, combWidth: 0.44, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Ivory Comb',
            values: { colorway: 'aged_ivory', accentColor: '', toothCount: 11, hasFiligreeCrown: false, combWidth: 0.36, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Imperial Empress Comb',
            values: { colorway: 'imperial_jade_ivory', accentColor: '', toothCount: 19, hasFiligreeCrown: true, combWidth: 0.54, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Nocturne Ebony Heirloom',
            values: { colorway: 'ebony_gilt', accentColor: '#00E5FF', toothCount: 15, hasFiligreeCrown: true, combWidth: 0.46, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Carved Jade-Inlay Comb',
            values: { colorway: 'imperial_jade_ivory', accentColor: '#FF3B6B', toothCount: 13, hasFiligreeCrown: false, combWidth: 0.48, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['gilded_hand_mirror', 'velvet_jewelry_coffer', 'ivory_hairpin_set', 'perfume_crystal_atomizer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeFaceted, makeSkinnedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aged_ivory', 'imperial_jade_ivory', 'ebony_gilt'], 'aged_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const toothCount = clampInt(options.toothCount, 11, 19, 15);
    const hasFiligreeCrown = options.hasFiligreeCrown !== undefined ? Boolean(options.hasFiligreeCrown) : true;
    const combWidth = clamp(options.combWidth, 0.36, 0.54, 0.44);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, toothCount, hasFiligreeCrown, combWidth, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: hasFiligreeCrown ? 'epic' : 'rare'
    });

    const PALETTES = {
        aged_ivory: {
            ivory: '#F5ECD8', trim: '#E5D3B0', brass: '#D4A24C',
            wood: '#5C3B24', velvet: '#8C2D3B', gem: '#C93B4B', ink: '#8C6239'
        },
        imperial_jade_ivory: {
            ivory: '#F3F0E6', trim: '#B8D4C2', brass: '#CFA652',
            wood: '#463024', velvet: '#275E4E', gem: '#3FB950', ink: '#4C7A64'
        },
        ebony_gilt: {
            ivory: '#3E3632', trim: '#5B4B40', brass: '#E0B45A',
            wood: '#2A211C', velvet: '#4E2A5E', gem: '#00E5FF', ink: '#D4A24C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.aged_ivory;
    const gemHex = resolveHex(accentColor, pal.gem);

    const combW = combWidth * S;
    const footH = 0.014 * S;
    const standH = 0.042 * S;
    const plinthTopY = footH + standH;
    const trimH = 0.012 * S;
    const velvetH = 0.022 * S;
    const velvetTopY = plinthTopY + trimH + velvetH - 0.004 * S;
    const toothBotY = velvetTopY - 0.006 * S;
    const toothH = 0.118 * S;
    const toothTopY = toothBotY + toothH;
    const spineH = 0.094 * S;
    const spineEdgeH = 0.052 * S;

    const L = strictLayout({
        S,
        combW,
        standW: combW + 0.092 * S,
        standH,
        standD: 0.116 * S,
        footH,
        plinthTopY,
        trimH,
        velvetH,
        velvetTopY,
        toothBotY,
        toothH,
        toothTopY,
        spineH,
        spineEdgeH,
        spineD: 0.030 * S,
        rToothTop: 0.0062 * S,
        rToothTip: 0.0032 * S,
        rGem: 0.022 * S,
        rStud: 0.0055 * S,
        gemY: toothTopY + spineH + 0.024 * S,
        centerY: toothTopY + spineH * 0.25
    });

    const matIvory = makeMat('mat_comb_ivory', 'primary_surface', {
        color: pal.ivory, roughness: 0.36, metalness: 0.04, hdrClearcoat: 0.38,
        microKind: 'horn_bone', aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matIvoryTrim = makeMat('mat_comb_ivory_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.50, metalness: 0.04,
        microKind: 'horn_bone', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_comb_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_comb_stand_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
    });
    const matVelvet = makeMat('mat_comb_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_comb_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.14,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aged_ivory;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_comb_ivory) matByName.mat_comb_ivory.color.set(p.ivory);
        if (matByName.mat_comb_ivory_trim) matByName.mat_comb_ivory_trim.color.set(p.trim);
        if (matByName.mat_comb_brass) matByName.mat_comb_brass.color.set(p.brass);
        if (matByName.mat_comb_stand_wood) matByName.mat_comb_stand_wood.color.set(p.wood);
        if (matByName.mat_comb_velvet) matByName.mat_comb_velvet.color.set(p.velvet);
        if (matByName.mat_comb_gem) {
            matByName.mat_comb_gem.color.set(g);
            setDayEmissive(matByName.mat_comb_gem, g, 0.28);
            setNightEmissive(matByName.mat_comb_gem, g, 1.45);
        }
    });

    const evalSpineTopY = (x) => {
        const u = Math.max(-1, Math.min(1, x / (L.combW * 0.5)));
        return L.toothTopY + L.spineEdgeH + (L.spineH - L.spineEdgeH) * Math.cos(u * Math.PI * 0.5);
    };
    const evalSpineBotY = (x) => {
        const u = Math.max(-1, Math.min(1, x / (L.combW * 0.5)));
        return L.toothTopY + 0.008 * S * Math.cos(u * Math.PI * 0.5);
    };

    // 1. Display Cradle Plinth, Velvet Cushion & Side Arms
    const plinthGeo = makeRoundedBox(L.standW, L.standH, L.standD, 0.014 * S, 2, 2.4);
    const plinth = markNamedPart(makeMesh('comb_stand_plinth', plinthGeo, matWood));
    plinth.position.set(0, L.footH + L.standH * 0.5, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const trimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW - 0.018 * S, L.trimH, L.standD - 0.018 * S, 0.004 * S, 2, 2.4));
    const trimBand = makeMesh('comb_stand_brass_trim', trimGeo, matBrass);
    trimBand.position.set(0, L.plinthTopY + L.trimH * 0.5 - 0.002 * S, 0);
    animGroup.add(trimBand);
    trimGeo.dispose();

    const velvetGeo = makeRoundedBox(L.combW * 0.94, L.velvetH, 0.048 * S, 0.008 * S, 2, 2.3);
    const velvetPad = markNamedPart(makeMesh('comb_stand_velvet_pad', velvetGeo, matVelvet));
    velvetPad.position.set(0, L.plinthTopY + L.trimH + L.velvetH * 0.5 - 0.004 * S, 0);
    animGroup.add(velvetPad);
    velvetGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.013 * S, 0], [0.017 * S, L.footH * 0.55], [0.012 * S, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
    ], 12));
    for (const [fx, fz, tag] of [
        [-1, 1, 'fl'], [1, 1, 'fr'], [-1, -1, 'bl'], [1, -1, 'br']
    ]) {
        const foot = makeMesh(`comb_stand_foot_${tag}`, footGeo, matBrass);
        foot.position.set(fx * (L.standW * 0.40), 0, fz * (L.standD * 0.34));
        animGroup.add(foot);
    }
    footGeo.dispose();

    const armH = (L.toothTopY + L.spineEdgeH * 0.42) - (L.plinthTopY - 0.006 * S);
    const armGeo = makeRoundedBox(0.022 * S, armH, 0.036 * S, 0.007 * S, 2, 2.4, 0.86);
    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.011 * S, 0], [0.014 * S, 0.010 * S], [0.007 * S, 0.022 * S], [0, 0.026 * S]
    ], 12));
    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.018 * S, 0.040 * S, 0.005 * S, 2, 2.4));
    for (const [sx, sideTag] of [[-1, 'l'], [1, 'r']]) {
        const armX = sx * (L.combW * 0.5 + 0.018 * S);
        const arm = makeMesh(`comb_cradle_arm_${sideTag}`, armGeo, matWood);
        arm.position.set(armX, L.plinthTopY - 0.006 * S + armH * 0.5, 0);
        animGroup.add(arm);

        const finial = makeMesh(`comb_cradle_finial_${sideTag}`, finialGeo, matBrass);
        finial.position.set(armX, L.plinthTopY - 0.006 * S + armH - 0.004 * S, 0);
        animGroup.add(finial);

        const yoke = makeMesh(`comb_cradle_yoke_${sideTag}`, yokeGeo, matBrass);
        yoke.position.set(sx * (L.combW * 0.5 + 0.006 * S), L.toothTopY + 0.010 * S, 0);
        animGroup.add(yoke);
    }
    armGeo.dispose();
    finialGeo.dispose();
    yokeGeo.dispose();

    // 2. Arched Ivory Comb Spine & Dorsal Bead
    const spinePts = [];
    const spanSteps = 14;
    for (let i = 0; i <= spanSteps; i++) {
        const x = -L.combW * 0.5 + (i / spanSteps) * L.combW;
        spinePts.push([x, evalSpineBotY(x)]);
    }
    for (let i = spanSteps; i >= 0; i--) {
        const x = -L.combW * 0.5 + (i / spanSteps) * L.combW;
        spinePts.push([x, evalSpineTopY(x)]);
    }
    const spineGeo = makeBeveledExtrude(spinePts, L.spineD, 0.006 * S, {
        axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2, smoothBevel: true
    });
    const spineMesh = markNamedPart(makeMesh('comb_ivory_spine', spineGeo, matIvory));
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const ridgePts = [];
    for (let i = 0; i <= 14; i++) {
        const x = -L.combW * 0.48 + (i / 14) * (L.combW * 0.96);
        ridgePts.push([x, evalSpineTopY(x) + 0.002 * S, 0]);
    }
    const ridgeGeo = makeTaperedTube(ridgePts, [0.005 * S, 0.009 * S, 0.005 * S], 18, 8, {
        profile: 'd_trim', normalHint: [0, 1, 0]
    });
    animGroup.add(markNamedPart(makeMesh('comb_spine_dorsal_bead', ridgeGeo, matIvoryTrim)));
    ridgeGeo.dispose();

    // Carved Botanical Scroll Decals (Front +Z and Back -Z)
    const matCarving = makeCanvasDecal('mat_comb_carving_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.ink;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.roundRect(18, 22, w - 36, h - 44, 28);
        ctx2d.stroke();

        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 4;
        for (const dir of [-1, 1]) {
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.bezierCurveTo(
                w * 0.5 + dir * w * 0.12, h * 0.18,
                w * 0.5 + dir * w * 0.24, h * 0.82,
                w * 0.5 + dir * w * 0.38, h * 0.46
            );
            ctx2d.stroke();

            ctx2d.beginPath();
            ctx2d.arc(w * 0.5 + dir * w * 0.30, h * 0.46, 16, 0, Math.PI * 2);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = pal.brass;
        for (let k = -2; k <= 2; k++) {
            const cx = w * 0.5 + k * 24;
            const cy = h * 0.5 - Math.abs(k) * 5;
            ctx2d.beginPath();
            ctx2d.ellipse(cx, cy, 8, 18 - Math.abs(k) * 2, k * 0.18, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, { width: 512, height: 160, roughness: 0.42, metalness: 0.24, transparent: true });

    mountSurfaceDecal('comb_carving_front', spineMesh, matCarving, [L.combW * 0.68, L.spineEdgeH * 0.88], {
        face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [0, -0.006 * S], conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('comb_carving_back', spineMesh, matCarving, [L.combW * 0.68, L.spineEdgeH * 0.88], {
        face: '-z', surfaceOffset: 0.0045 * S, offsetUV: [0, -0.006 * S], conformToSurface: 'auto', parent: animGroup
    });

    // 3. Outer End-Guards, Gilded Shoulder Collars & Rivets
    const guardH = L.toothH + 0.016 * S;
    const guardGeo = makeRoundedBox(0.018 * S, guardH, L.spineD * 0.72, 0.005 * S, 2, 2.3, 0.84);
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.spineEdgeH * 0.86, L.spineD + 0.008 * S, 0.006 * S, 2, 2.4));
    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    for (const [sx, sideTag] of [[-1, 'l'], [1, 'r']]) {
        const gx = sx * (L.combW * 0.5 - 0.010 * S);
        const guard = makeMesh(`comb_end_guard_${sideTag}`, guardGeo, matIvoryTrim);
        guard.position.set(gx, L.toothBotY + guardH * 0.5, 0);
        animGroup.add(guard);

        const cap = makeMesh(`comb_shoulder_cap_${sideTag}`, capGeo, matBrass);
        cap.position.set(sx * (L.combW * 0.5 - 0.004 * S), L.toothTopY + L.spineEdgeH * 0.46, 0);
        animGroup.add(cap);

        for (const [sz, fTag] of [[1, 'f'], [-1, 'b']]) {
            const stud = makeMesh(`comb_cap_rivet_${sideTag}_${fTag}`, studGeo, matBrass);
            stud.position.set(sx * (L.combW * 0.5 - 0.004 * S), L.toothTopY + L.spineEdgeH * 0.46, sz * (L.spineD * 0.5 + 0.004 * S));
            animGroup.add(stud);
        }
    }
    guardGeo.dispose();
    capGeo.dispose();

    // 4. Individual Carved Ivory Teeth (Dynamic Structure Knob: toothCount)
    const innerSpan = L.combW - 0.056 * S;
    for (let i = 0; i < toothCount; i++) {
        const u = toothCount > 1 ? i / (toothCount - 1) : 0.5;
        const tx = -innerSpan * 0.5 + u * innerSpan;
        const rootY = evalSpineBotY(tx) + 0.012 * S;
        const tipY = L.toothBotY;
        const toothGeo = makeTaperedTube(
            [[tx, rootY, 0], [tx, (rootY + tipY) * 0.5, 0], [tx, tipY, 0]],
            [L.rToothTop, L.rToothTop * 0.80, L.rToothTip],
            6, 8, { profile: 'round', aspect: 1.35, normalHint: [0, 0, 1] }
        );
        animGroup.add(makeMesh(`comb_ivory_tooth_${i + 1}`, toothGeo, matIvory));
        toothGeo.dispose();
    }

    // 5. Optional Gilded Filigree Crown, Centerpiece Cabochon Gem & Skinned Silk Tassel
    if (hasFiligreeCrown) {
        const archPts = [];
        for (let i = 0; i <= 16; i++) {
            const t = i / 16;
            const x = (-0.36 + t * 0.72) * L.combW;
            const y = evalSpineTopY(x) + 0.016 * S * Math.sin(t * Math.PI) + 0.002 * S;
            archPts.push([x, y, 0]);
        }
        const archGeo = bakeConvexEdgeHighlight(makeTaperedTube(archPts, [0.004 * S, 0.007 * S, 0.004 * S], 18, 8, {
            profile: 'd_trim', normalHint: [0, 1, 0]
        }));
        animGroup.add(markNamedPart(makeMesh('comb_crown_filigree_arch', archGeo, matBrass)));
        archGeo.dispose();

        for (const [sx, sideTag] of [[-1, 'l'], [1, 'r']]) {
            const sPts = [
                [sx * 0.032 * S, L.gemY - 0.008 * S, 0],
                [sx * 0.072 * S, evalSpineTopY(sx * 0.072 * S) + 0.020 * S, 0],
                [sx * 0.112 * S, evalSpineTopY(sx * 0.112 * S) + 0.006 * S, 0],
                [sx * 0.145 * S, evalSpineTopY(sx * 0.145 * S) + 0.012 * S, 0]
            ];
            const scrollGeo = makeTaperedTube(sPts, [0.005 * S, 0.004 * S, 0.0035 * S], 10, 6, { profile: 'round' });
            animGroup.add(makeMesh(`comb_crown_scroll_${sideTag}`, scrollGeo, matBrass));
            scrollGeo.dispose();

            const bead = makeMesh(`comb_crown_bead_${sideTag}`, studGeo, matBrass);
            bead.position.set(sx * 0.072 * S, evalSpineTopY(sx * 0.072 * S) + 0.022 * S, 0);
            animGroup.add(bead);
        }

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.gemY, 0], {
            role: 'energy_core', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.012 * S], [L.rGem * 1.18, -0.012 * S], [L.rGem * 1.32, 0],
            [L.rGem * 1.18, 0.012 * S], [0, 0.012 * S]
        ], 14));
        const bezelMesh = makeMesh('comb_crown_gem_bezel', bezelGeo, matBrass);
        bezelMesh.rotation.x = Math.PI * 0.5;
        corePivot.add(bezelMesh);
        bezelGeo.dispose();

        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 1)));
        const gemMesh = markNamedPart(makeMesh('comb_crown_gem', gemGeo, matGem, false));
        gemMesh.scale.set(0.95, 1.18, 0.68);
        corePivot.add(gemMesh);
        gemGeo.dispose();

        // Asymmetric Heirloom Accent: Right-side brass jump ring + skinned silk tassel
        const pinX = L.combW * 0.5 + 0.022 * S;
        const pinY = L.toothTopY + L.spineEdgeH * 0.70;
        const pinGeo = makeRoundedBox(0.024 * S, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.4);
        const pinMesh = makeMesh('comb_tassel_pin', pinGeo, matBrass);
        pinMesh.position.set(L.combW * 0.5 + 0.012 * S, pinY, 0);
        animGroup.add(pinMesh);
        pinGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.011 * S, 0.0028 * S, 6, 14);
        const ringMesh = makeMesh('comb_tassel_ring', ringGeo, matBrass);
        ringMesh.position.set(pinX + 0.006 * S, pinY - 0.004 * S, 0);
        ringMesh.rotation.y = Math.PI * 0.35;
        animGroup.add(ringMesh);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(mountPivotAtLocal('tassel_pivot', animGroup, [pinX + 0.008 * S, pinY - 0.014 * S, 0], {
            role: 'cloth_chain', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 25], z: [-25, 25] }
        }));
        const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.005 * S, 0], [0.011 * S, -0.018 * S], [0.009 * S, -0.022 * S], [0, -0.020 * S]
        ], 10));
        tasselPivot.add(makeMesh('comb_tassel_bell', bellGeo, matBrass));
        bellGeo.dispose();

        makeSkinnedTube(
            'comb_silk_tassel',
            [[0, -0.016 * S, 0], [0.004 * S, -0.048 * S, 0.002 * S], [0.008 * S, -0.086 * S, 0.004 * S], [0.006 * S, -0.112 * S, 0.003 * S]],
            [0.007 * S, 0.011 * S, 0.013 * S, 0.009 * S],
            matVelvet,
            { boneCount: 3, bonePrefix: 'tassel_', parent: tasselPivot, ignoreGroundAlign: true, tubularSeg: 10, radialSeg: 8 }
        );
    }
    studGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_comb_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}