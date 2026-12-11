// Asset: chef_hat | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Sculpted Master Chef Toque Blanche with elliptical host-fit cavity, 12 starched pleats, cloud puff crown,
// optional brass culinary star emblem, rear knotted skinned ribbon tails, and tucked wooden tasting spoon.

export const meta = {
    id: 'chef_hat',
    name: 'Master Chef Toque Hat',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.24,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'flatten_crown'
    },
    affordances: ['equippable_head', 'soft_crown_sway'],
    sceneTags: ['hat', 'chef', 'kitchen', 'culinary', 'wearable', 'headgear'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_white', options: ['classic_white', 'bistro_charcoal', 'patisserie_cream'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.05, min: 0.95, max: 1.25, step: 0.05 },
        puffHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        tiltAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        hasEmblemAndTies: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Master Toque',
            values: { colorway: 'classic_white', fitClearance: 1.05, puffHeight: 1.0, tiltAmount: 0.2, hasEmblemAndTies: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Line Cook',
            values: { colorway: 'bistro_charcoal', fitClearance: 0.95, puffHeight: 0.75, tiltAmount: 0.0, hasEmblemAndTies: false, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Executive Chef',
            values: { colorway: 'classic_white', fitClearance: 1.15, puffHeight: 1.35, tiltAmount: 0.4, hasEmblemAndTies: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Late Bistro Service',
            values: { colorway: 'bistro_charcoal', fitClearance: 1.05, puffHeight: 1.1, tiltAmount: 0.6, hasEmblemAndTies: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Jaunty Patisserie',
            values: { colorway: 'patisserie_cream', fitClearance: 1.2, puffHeight: 0.85, tiltAmount: 0.8, hasEmblemAndTies: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['chef_apron_backpack', 'cast_iron_skillet', 'copper_saucepan', 'baker_character'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
        mountPivotAtLocal, makeBonePivot, makeOffsetGroup,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_white', 'bistro_charcoal', 'patisserie_cream'], 'classic_white');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.25, 1.05);
    const puffHeight = clamp(options.puffHeight, 0.75, 1.35, 1.0);
    const tiltAmount = clamp(options.tiltAmount, 0.0, 1.0, 0.2);
    const hasEmblemAndTies = options.hasEmblemAndTies !== undefined ? Boolean(options.hasEmblemAndTies) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, puffHeight, tiltAmount, hasEmblemAndTies, nightMode, scale: S });

    const PALETTES = {
        classic_white: { cloth: '#F6F3EC', trim: '#C93B4B', liner: '#3E434D', brass: '#D4A24C', wood: '#9C6B3F', core: '#FF9E2C' },
        bistro_charcoal: { cloth: '#3B404A', trim: '#D4A24C', liner: '#262A31', brass: '#D4A24C', wood: '#8C5B32', core: '#FF9E2C' },
        patisserie_cream: { cloth: '#FFF2DC', trim: '#2F6FD6', liner: '#5A4638', brass: '#D4A24C', wood: '#A87444', core: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_white;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('hat', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth
    });

    const rInX = Math.max(0.152, clr.innerRx || 0.162) * S;
    const rInZ = Math.max(0.162, clr.innerRz || 0.174) * S;
    const bandThick = 0.018 * S;

    const L = strictLayout({
        S,
        rInX,
        rInZ,
        rOutX: rInX + bandThick,
        rOutZ: rInZ + bandThick,
        bandH: 0.115 * S,
        crownClearY: Math.max(0.088 * S, (clr.crownClearY || 0.09) * S),
        pleatH: 0.145 * S * puffHeight,
        rPuff: (rInX + bandThick) * 1.18,
        puffCenterY: 0.155 * S * puffHeight,
        rBezel: 0.036 * S,
        rGrommet: 0.008 * S
    });

    const matCloth = makeMat('mat_toque_cloth', 'primary_surface', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matLiner = makeMat('mat_toque_liner', 'secondary_trim', {
        color: pal.liner, roughness: 0.88, metalness: 0.02, microKind: 'cloth'
    });
    const matTrim = makeMat('mat_toque_trim', 'cloth_accent', {
        color: pal.trim, roughness: 0.54, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_tasting_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.03, microKind: 'wood'
    });
    const matBrass = makeMat('mat_chef_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_star_pin', 'emissive_core', {
        color: pal.core, roughness: 0.14, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.35 : 0.15,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.15,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matEmblemDecal = makeCanvasDecal('mat_chef_emblem_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = pal.trim;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
            const rr = i % 2 === 0 ? rad * 0.54 : rad * 0.24;
            const px = cx + Math.cos(a) * rr;
            const py = cy + Math.sin(a) * rr;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_white;
        if (matByName.mat_toque_cloth) matByName.mat_toque_cloth.color.set(p.cloth);
        if (matByName.mat_toque_liner) matByName.mat_toque_liner.color.set(p.liner);
        if (matByName.mat_toque_trim) matByName.mat_toque_trim.color.set(p.trim);
        if (matByName.mat_tasting_wood) matByName.mat_tasting_wood.color.set(p.wood);
        if (matByName.mat_chef_brass) matByName.mat_chef_brass.color.set(p.brass);
        if (matByName.mat_star_pin) {
            matByName.mat_star_pin.color.set(p.core);
            setDayEmissive(matByName.mat_star_pin, p.core, 0.15);
            setNightEmissive(matByName.mat_star_pin, p.core, 1.35);
        }
    });

    const aspectZ = L.rOutZ / L.rOutX;

    // 1. Primary Headband (watertight double-walled cup preserving inner skull cavity)
    const bandGeo = makeLatheProfile([
        [0, L.bandH * 0.84],
        [L.rInX * 0.65, L.bandH * 0.81],
        [L.rInX, L.bandH * 0.70],
        [L.rInX, 0.004 * S],
        [L.rInX + 0.008 * S, -0.005 * S],
        [L.rOutX, 0.004 * S],
        [L.rOutX * 1.025, L.bandH * 0.48],
        [L.rOutX * 1.038, L.bandH * 0.96],
        [L.rOutX * 0.94, L.bandH * 1.04],
        [0, L.bandH * 1.05]
    ], 32, [1, 1, aspectZ]);
    const bandMesh = markNamedPart(makeMesh('toque_headband_outer', bandGeo, matCloth));
    animGroup.add(bandMesh);

    const linerGeo = makeLatheProfile([
        [0, L.bandH * 0.78],
        [L.rInX * 0.75, L.bandH * 0.74],
        [L.rInX * 0.97, L.bandH * 0.62],
        [L.rInX * 0.97, 0.014 * S],
        [L.rInX * 0.94, 0.012 * S],
        [L.rInX * 0.94, L.bandH * 0.58],
        [L.rInX * 0.68, L.bandH * 0.70],
        [0, L.bandH * 0.74]
    ], 24, [1, 1, aspectZ]);
    animGroup.add(makeMesh('toque_inner_liner', linerGeo, matLiner));

    // Contrast piping rings at lower and upper headband borders
    const pipingSegs = 32;
    const botRingPts = [];
    const topRingPts = [];
    for (let i = 0; i < pipingSegs; i++) {
        const a = (i / pipingSegs) * Math.PI * 2;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        botRingPts.push([ca * (L.rOutX * 1.015), 0.015 * S, sa * (L.rOutZ * 1.015)]);
        topRingPts.push([ca * (L.rOutX * 1.042), L.bandH - 0.012 * S, sa * (L.rOutZ * 1.042)]);
    }
    animGroup.add(makeMesh('toque_rim_piping_bot', makeTaperedTube(botRingPts, 0.0065 * S, 36, 8, { closed: true }), matTrim));
    animGroup.add(makeMesh('toque_rim_piping_top', makeTaperedTube(topRingPts, 0.0065 * S, 36, 8, { closed: true }), matTrim));

    // Side seam tabs & 4 brass air-vent grommets
    for (const [idx, sgn] of [1, -1].entries()) {
        const tab = makeMesh(`band_seam_tab_${idx === 0 ? 'l' : 'r'}`, makeRoundedBox(0.014 * S, L.bandH * 0.76, 0.026 * S, 0.005 * S, 2, 2.4), matCloth);
        tab.position.set(sgn * (L.rOutX * 1.01), L.bandH * 0.50, -0.02 * S);
        animGroup.add(tab);

        for (const [gIdx, azDeg] of [74, 106].entries()) {
            const az = (azDeg * Math.PI) / 180;
            const gx = sgn * Math.sin(az) * (L.rOutX * 1.022);
            const gz = Math.cos(az) * (L.rOutZ * 1.022);
            const gromGeo = makeLatheProfile([
                [0, -0.006 * S],
                [L.rGrommet, -0.006 * S],
                [L.rGrommet * 1.08, 0.003 * S],
                [L.rGrommet * 0.55, 0.005 * S],
                [0, 0.002 * S]
            ], 12);
            const grom = makeMesh(`band_vent_grommet_${idx * 2 + gIdx + 1}`, gromGeo, matBrass);
            grom.position.set(gx, L.bandH * 0.54, gz);
            grom.rotation.z = -sgn * Math.PI * 0.5;
            grom.rotation.y = sgn * (az - Math.PI * 0.5);
            animGroup.add(grom);
        }
    }

    // 2. Crown Sway Pivot (Zeroed Rest Pose + Offset Sink for tiltAmount)
    const crownPivot = markNamedPart(mountPivotAtLocal('crown_sway_pivot', animGroup, [0, L.bandH * 0.88, 0], {
        role: 'hat_plume',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-18, 18], z: [-18, 18] }
    }));
    const crownHost = makeOffsetGroup(crownPivot, 'crown_sway_offset', {
        rot: [-0.07 * tiltAmount, 0, -0.16 * tiltAmount],
        pos: [0, 0, 0]
    });

    // Flaring inner pleated skirt core
    const skirtGeo = makeLatheProfile([
        [0, -0.018 * S],
        [L.rOutX * 0.90, -0.016 * S],
        [L.rOutX * 0.98, 0.025 * S],
        [L.rOutX * 1.12, L.pleatH * 0.55],
        [L.rOutX * 1.16, L.pleatH * 0.95],
        [L.rOutX * 0.85, L.pleatH * 1.12],
        [0, L.pleatH * 1.16]
    ], 28, [1, 1, aspectZ]);
    crownHost.add(markNamedPart(makeMesh('toque_pleat_skirt', skirtGeo, matCloth)));

    // 12 Sculpted Vertical Starched Pleats
    const pleatCount = 12;
    for (let i = 0; i < pleatCount; i++) {
        const a = (i / pleatCount) * Math.PI * 2 + 0.13;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        const jitter = (rand() - 0.5) * 0.008 * S;
        const p0 = [ca * L.rOutX * 0.96, -0.012 * S, sa * L.rOutZ * 0.96];
        const p1 = [ca * (L.rOutX * 1.11 + jitter), L.pleatH * 0.42, sa * (L.rOutZ * 1.11 + jitter)];
        const p2 = [ca * (L.rOutX * 1.19 + jitter), L.pleatH * 0.82, sa * (L.rOutZ * 1.19 + jitter)];
        const p3 = [ca * L.rOutX * 0.86, L.pleatH * 1.08, sa * L.rOutZ * 0.86];
        const pleatGeo = makeTaperedTube([p0, p1, p2, p3], [0.024 * S, 0.036 * S, 0.042 * S, 0.028 * S], 10, 8);
        crownHost.add(makeMesh(`toque_pleat_${i + 1}`, pleatGeo, matCloth));
    }

    // Plump Multi-Lobe Cloud Puff Crown
    const puffCoreGeo = makeSmoothBlob(L.rPuff * 0.94, {
        wSeg: 20, hSeg: 14, amp: 0.04, freq: 2.2, scaleX: 1.06, scaleY: 0.68, scaleZ: 1.06, seed: 19
    });
    const puffCore = markNamedPart(makeMesh('toque_puff_core', puffCoreGeo, matCloth));
    puffCore.position.set(0, L.puffCenterY + 0.045 * S * puffHeight, 0);
    crownHost.add(puffCore);

    const lobeAngles = [0.2, 1.25, 2.3, 3.35, 4.4, 5.45];
    for (const [idx, ang] of lobeAngles.entries()) {
        const asymLift = idx === 1 ? 0.024 * S * puffHeight : (idx === 4 ? -0.010 * S : 0);
        const lobeScale = idx === 1 ? 1.12 : (idx % 2 === 0 ? 1.02 : 0.94);
        const rOrbit = L.rPuff * 0.56;
        const lobeGeo = makeSmoothBlob(L.rPuff * 0.54 * lobeScale, {
            wSeg: 14, hSeg: 10, amp: 0.045, freq: 2.4, scaleX: 1.08, scaleY: 0.84, scaleZ: 1.04, seed: 31 + idx * 7
        });
        const lobe = makeMesh(`toque_puff_lobe_${idx + 1}`, lobeGeo, matCloth);
        lobe.position.set(
            Math.cos(ang) * rOrbit,
            L.puffCenterY + 0.068 * S * puffHeight + asymLift,
            Math.sin(ang) * rOrbit * aspectZ
        );
        crownHost.add(lobe);
    }

    const crownTuftGeo = makeSmoothBlob(L.rPuff * 0.44, {
        wSeg: 14, hSeg: 10, amp: 0.05, freq: 2.6, scaleX: 1.1, scaleY: 0.62, scaleZ: 1.05, seed: 83
    });
    const crownTuft = makeMesh('toque_puff_crown_tuft', crownTuftGeo, matCloth);
    crownTuft.position.set(0.012 * S, L.puffCenterY + 0.145 * S * puffHeight, 0.008 * S);
    crownHost.add(crownTuft);

    // 3. Structural Feature Toggle: Culinary Star Emblem, Rear Knotted Skinned Ribbon Ties & Side Tasting Spoon
    if (hasEmblemAndTies) {
        // Front brass culinary star medallion
        const bezelGeo = makeLatheProfile([
            [0, -0.012 * S],
            [L.rBezel, -0.012 * S],
            [L.rBezel * 1.06, 0.004 * S],
            [L.rBezel * 0.88, 0.009 * S],
            [L.rBezel * 0.78, 0.005 * S],
            [0, 0.005 * S]
        ], 20);
        const bezelMesh = markNamedPart(makeMesh('emblem_bezel', bezelGeo, matBrass));
        bezelMesh.position.set(0, L.bandH * 0.52, L.rOutZ * 1.015);
        bezelMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(bezelMesh);

        const plateGeo = makeLatheProfile([
            [0, -0.004 * S],
            [L.rBezel * 0.80, -0.004 * S],
            [L.rBezel * 0.80, 0.006 * S],
            [0, 0.006 * S]
        ], 18);
        const plateMesh = makeMesh('emblem_plate', plateGeo, matTrim);
        plateMesh.position.set(0, L.bandH * 0.52, L.rOutZ * 1.022);
        plateMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(plateMesh);

        mountSurfaceDecal('emblem_decal', plateMesh, matEmblemDecal, [L.rBezel * 1.46, L.rBezel * 1.46], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.0045
        });

        const starPin = makeMesh('emblem_star_pin', makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)), matCore, false);
        starPin.position.set(0, L.bandH * 0.52 + L.rBezel * 0.92, L.rOutZ * 1.042);
        animGroup.add(starPin);

        // Rear knotted ribbon bow + skinned dangling tails (back-3/4 polish)
        const rearKnot = markNamedPart(makeMesh('rear_tie_knot', makeRoundedBox(0.032 * S, 0.026 * S, 0.022 * S, 0.008 * S, 2, 2.5), matTrim));
        rearKnot.position.set(0, L.bandH * 0.46, -L.rOutZ * 1.03);
        animGroup.add(rearKnot);

        for (const [bIdx, sgn] of [1, -1].entries()) {
            const loopPts = [
                [0, 0, 0],
                [sgn * 0.044 * S, 0.024 * S, -0.014 * S],
                [sgn * 0.064 * S, 0.002 * S, -0.018 * S],
                [sgn * 0.042 * S, -0.020 * S, -0.012 * S],
                [0, -0.004 * S, 0]
            ];
            const bowLoop = makeMesh(
                `rear_bow_loop_${bIdx === 0 ? 'l' : 'r'}`,
                makeTaperedTube(loopPts, [0.008 * S, 0.014 * S, 0.016 * S, 0.013 * S, 0.008 * S], 12, 6, { profile: 'ribbon', aspect: 0.38 }),
                matTrim
            );
            bowLoop.position.set(0, L.bandH * 0.46, -L.rOutZ * 1.032);
            animGroup.add(bowLoop);
        }

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.bandH * 0.44, -L.rOutZ * 1.035], {
            role: 'cloth_chain',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-10, 45], z: [-25, 25] }
        }));

        makeSkinnedTube('rear_ribbon_tail_l', [
            [0.008 * S, 0, 0],
            [0.024 * S, -0.045 * S, -0.014 * S],
            [0.038 * S, -0.095 * S, -0.022 * S],
            [0.046 * S, -0.140 * S, -0.016 * S]
        ], [0.012 * S, 0.015 * S, 0.016 * S, 0.010 * S], matTrim, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, pinRoot: true,
            profile: 'ribbon', aspect: 0.32, normalHint: [0, 0, -1]
        });

        makeSkinnedTube('rear_ribbon_tail_r', [
            [-0.008 * S, 0, 0],
            [-0.022 * S, -0.042 * S, -0.012 * S],
            [-0.034 * S, -0.088 * S, -0.020 * S],
            [-0.042 * S, -0.128 * S, -0.014 * S]
        ], [0.012 * S, 0.014 * S, 0.015 * S, 0.010 * S], matTrim, {
            boneCount: 3, bonePrefix: 'tassel_r', parent: tasselPivot, pinRoot: true,
            profile: 'ribbon', aspect: 0.32, normalHint: [0, 0, -1]
        });

        // Hero Asymmetry: Tucked mini wooden tasting spoon on right (-X) band
        const spoonStrap = makeMesh('spoon_keeper_strap', makeRoundedBox(0.016 * S, 0.030 * S, 0.034 * S, 0.005 * S, 2, 2.4), matTrim);
        spoonStrap.position.set(-L.rOutX * 1.045, L.bandH * 0.56, 0.035 * S);
        animGroup.add(spoonStrap);

        const spoonHandleGeo = makeTaperedTube([
            [-L.rOutX * 1.055, L.bandH * 0.16, 0.018 * S],
            [-L.rOutX * 1.072, L.bandH * 0.62, 0.036 * S],
            [-L.rOutX * 1.095, L.bandH * 1.18, 0.056 * S]
        ], [0.006 * S, 0.007 * S, 0.0055 * S], 10, 8);
        animGroup.add(markNamedPart(makeMesh('tasting_spoon_handle', spoonHandleGeo, matWood)));

        const spoonBowlGeo = makeSmoothBlob(0.020 * S, {
            wSeg: 12, hSeg: 10, amp: 0.02, freq: 2.0, scaleX: 0.45, scaleY: 1.35, scaleZ: 0.92, seed: 55
        });
        const spoonBowl = makeMesh('tasting_spoon_bowl', spoonBowlGeo, matWood);
        spoonBowl.position.set(-L.rOutX * 1.102, L.bandH * 1.34, 0.064 * S);
        spoonBowl.rotation.z = 0.18;
        spoonBowl.rotation.x = 0.22;
        animGroup.add(spoonBowl);

        const ferruleGeo = makeLatheProfile([
            [0, -0.008 * S],
            [0.0085 * S, -0.008 * S],
            [0.0085 * S, 0.008 * S],
            [0, 0.008 * S]
        ], 10);
        const ferrule = makeMesh('tasting_spoon_ferrule', ferruleGeo, matBrass);
        ferrule.position.set(-L.rOutX * 1.068, L.bandH * 0.44, 0.029 * S);
        ferrule.rotation.z = 0.18;
        ferrule.rotation.x = 0.22;
        animGroup.add(ferrule);
    }

    // 4. Mandatory Socket & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'hat',
        hairOcclusion: 'flatten_crown'
    });

    addCollider({
        name: 'col_hat_band',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.bandH * 0.5, 0],
        halfExtents: [L.rOutX * 1.05, L.bandH * 0.52, L.rOutZ * 1.05],
        layer: 'equipment'
    });

    addCollider({
        name: 'col_hat_crown',
        type: 'box',
        parentNode: crownPivot,
        center: [0, L.puffCenterY + 0.03 * S * puffHeight, 0],
        halfExtents: [L.rPuff * 1.05, (L.pleatH + 0.12 * S * puffHeight) * 0.55, L.rPuff * 1.05 * aspectZ],
        layer: 'equipment'
    });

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