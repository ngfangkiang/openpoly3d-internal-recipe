// Asset: iron_ingot | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Vinyl Chibi Forged Iron Ingot Stack

export const meta = {
    id: 'iron_ingot',
    name: 'Forged Iron Ingot',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'crafting_material'],
    sceneTags: ['iron', 'ingot', 'metal', 'bar', 'ore', 'crafting', 'smithing', 'loot', 'pickup', 'dwarf', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        alloyGrade: { type: 'select', group: 'style', default: 'forged_iron', options: ['raw_pig_iron', 'forged_iron', 'tempered_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stackCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 3, step: 1 },
        hasBindingStrap: { type: 'boolean', group: 'structure', default: true },
        barLength: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.44, step: 0.04 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Forged Iron Stack',
            values: { alloyGrade: 'forged_iron', accentColor: '', stackCount: 3, hasBindingStrap: true, barLength: 0.36, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Single Pig-Iron Bar',
            values: { alloyGrade: 'raw_pig_iron', accentColor: '', stackCount: 1, hasBindingStrap: false, barLength: 0.28, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Master Steel Bullion',
            values: { alloyGrade: 'tempered_steel', accentColor: '', stackCount: 3, hasBindingStrap: true, barLength: 0.44, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Fresh-Forged Ember Stack',
            values: { alloyGrade: 'forged_iron', accentColor: '#FF9E2C', stackCount: 3, hasBindingStrap: true, barLength: 0.40, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Twin Steel Bars',
            values: { alloyGrade: 'tempered_steel', accentColor: '#00E5FF', stackCount: 2, hasBindingStrap: false, barLength: 0.32, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['stylized_blacksmith_anvil', 'golden_elixir_flask', 'raw_iron_ore_chunk', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const alloyGrade = pick(options.alloyGrade, ['raw_pig_iron', 'forged_iron', 'tempered_steel'], 'forged_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stackCount = clampInt(options.stackCount, 1, 3, 3);
    const hasBindingStrap = options.hasBindingStrap !== undefined ? Boolean(options.hasBindingStrap) : true;
    const barLength = clamp(options.barLength, 0.28, 0.44, 0.36);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ alloyGrade, accentColor, stackCount, hasBindingStrap, barLength, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, hostRoleTrack: 'dwarf_veteran'
    });

    const PALETTES = {
        raw_pig_iron: { iron: '#5B626D', scale: '#343942', brass: '#B98943', leather: '#523420', ember: '#FF7A24' },
        forged_iron: { iron: '#7C8794', scale: '#3D444E', brass: '#D4A24C', leather: '#5E3B23', ember: '#FF9E2C' },
        tempered_steel: { iron: '#B0BCC9', scale: '#4B5461', brass: '#E2B857', leather: '#473022', ember: '#00E5FF' }
    };
    const pal = PALETTES[alloyGrade] || PALETTES.forged_iron;
    const emberHex = resolveHex(accentColor, pal.ember);

    const barW = 0.148 * S;
    const barH = 0.082 * S;
    const barL = barLength * S;
    const stackGap = 0.012 * S;
    const totalH = stackCount === 3 ? barH * 2.0 : barH;

    const L = strictLayout({
        S,
        barW,
        barH,
        barL,
        bevel: 0.014 * S,
        taper: 0.74,
        stackGap,
        stackCount,
        hasBindingStrap,
        topDishW: barW * 0.56,
        topDishL: barL * 0.62,
        topDishH: 0.018 * S,
        plateW: barW * 0.34,
        plateL: barL * 0.36,
        plateH: 0.008 * S,
        totalH,
        centerY: totalH * 0.5
    });

    const matIron = makeMat('mat_ingot_iron', 'primary_surface', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoMode: 'warm'
    });
    const matScale = makeMat('mat_ingot_scale', 'stone_mineral', {
        color: pal.scale,
        roughness: 0.84,
        metalness: 0.08,
        microKind: 'stone',
        aoMode: 'warm'
    });
    const matBrass = makeMat('mat_ingot_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92,
        microKind: 'metal'
    });
    const matLeather = makeMat('mat_ingot_leather', 'cloth_accent', {
        color: pal.leather,
        roughness: 0.76,
        metalness: 0.02,
        microKind: 'leather',
        aoMode: 'warm'
    });
    const matEmber = makeMat('mat_ingot_ember', 'emissive_core', {
        color: nightMode ? emberHex : pal.scale,
        roughness: 0.36,
        metalness: 0.14,
        emissive: emberHex,
        emissiveIntensity: nightMode ? 1.35 : 0.08,
        dayEmissive: '#3A1E10',
        dayEmissiveIntensity: 0.08,
        nightEmissive: emberHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matHallmarkDecal = makeCanvasDecal('mat_ingot_hallmark_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B3038';
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);

        ctx.fillStyle = '#E6B84C';
        ctx.beginPath();
        ctx.moveTo(w * 0.26, h * 0.34);
        ctx.lineTo(w * 0.74, h * 0.34);
        ctx.lineTo(w * 0.66, h * 0.46);
        ctx.lineTo(w * 0.58, h * 0.46);
        ctx.lineTo(w * 0.62, h * 0.58);
        ctx.lineTo(w * 0.38, h * 0.58);
        ctx.lineTo(w * 0.42, h * 0.46);
        ctx.lineTo(w * 0.34, h * 0.46);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Fe-56', w * 0.5, h * 0.22, w * 0.72);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 40px sans-serif';
        ctx.fillText('FORGED', w * 0.5, h * 0.76, w * 0.76);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.22, transparent: true });

    const matTagDecal = makeCanvasDecal('mat_ingot_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#E8D5B5';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#3A2414';
        ctx.font = 'bold 52px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('10 KG', w * 0.5, h * 0.38, w * 0.76);
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('GRADE A', w * 0.5, h * 0.70, w * 0.76);
    }, { width: 256, height: 256, roughness: 0.74, metalness: 0.04, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.alloyGrade] || PALETTES.forged_iron;
        const g = rHex(applied.accentColor, p.ember);
        if (matByName.mat_ingot_iron) matByName.mat_ingot_iron.color.set(p.iron);
        if (matByName.mat_ingot_scale) matByName.mat_ingot_scale.color.set(p.scale);
        if (matByName.mat_ingot_brass) matByName.mat_ingot_brass.color.set(p.brass);
        if (matByName.mat_ingot_leather) matByName.mat_ingot_leather.color.set(p.leather);
        if (matByName.mat_ingot_ember) {
            matByName.mat_ingot_ember.color.set(applied.nightMode ? g : p.scale);
            setDayEmissive(matByName.mat_ingot_ember, '#3A1E10', 0.08);
            setNightEmissive(matByName.mat_ingot_ember, g, 1.35);
        }
    });

    const barSlots = [];
    if (stackCount === 1) {
        barSlots.push({ x: 0, y: L.barH * 0.5, z: 0, yaw: 0, exposedTop: true });
    } else if (stackCount === 2) {
        const dx = L.barW * 0.5 + L.stackGap * 0.5;
        barSlots.push({ x: -dx, y: L.barH * 0.5, z: 0, yaw: 0.018, exposedTop: true });
        barSlots.push({ x: dx, y: L.barH * 0.5, z: 0, yaw: -0.016, exposedTop: true });
    } else {
        const dx = L.barW * 0.5 + L.stackGap * 0.5;
        barSlots.push({ x: -dx, y: L.barH * 0.5, z: 0, yaw: 0.014, exposedTop: false });
        barSlots.push({ x: dx, y: L.barH * 0.5, z: 0, yaw: -0.012, exposedTop: false });
        barSlots.push({ x: 0, y: L.barH * 1.5 - 0.002 * S, z: 0, yaw: 0.008, exposedTop: true });
    }

    const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barW, L.barH, L.barL, L.bevel, {
        segments: 2, smoothness: 2.25, taper: L.taper, taperAnchor: 'bottom'
    }));
    const dishGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        L.topDishW, L.topDishH, L.topDishL, 0.013 * S, 0.007 * S, 0.003 * S, { upAxis: '+y' }
    ));
    const shieldPts = [
        [-L.plateW * 0.5, -L.plateL * 0.36],
        [-L.plateW * 0.34, -L.plateL * 0.5],
        [L.plateW * 0.34, -L.plateL * 0.5],
        [L.plateW * 0.5, -L.plateL * 0.36],
        [L.plateW * 0.5, L.plateL * 0.36],
        [L.plateW * 0.34, L.plateL * 0.5],
        [-L.plateW * 0.34, L.plateL * 0.5],
        [-L.plateW * 0.5, L.plateL * 0.36]
    ];
    const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, L.plateH, 0.002 * S, { axis: 'y', bevelSegments: 2 }));
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barW * 0.36, L.barH * 0.24, 0.022 * S, 0.005 * S, 2, 2.3));
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.barH * 0.16, L.barL * 0.58, 0.004 * S, 2, 2.3));
    const emberGeo = makeRoundedBox(L.barW * 0.26, 0.009 * S, 0.016 * S, 0.003 * S, 1, 2.2);
    const pipGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    const chipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.012 * S, 0.032 * S, 0.004 * S, 1, 2.2));

    barSlots.forEach((slot, idx) => {
        const n = idx + 1;
        const barGroup = new THREE.Group();
        barGroup.name = `ingot_bar_${n}_group`;
        barGroup.position.set(slot.x, slot.y, slot.z);
        barGroup.rotation.y = slot.yaw;
        animGroup.add(barGroup);

        const bodyMesh = markNamedPart(makeMesh(`ingot_${n}_body`, bodyGeo, matIron));
        barGroup.add(bodyMesh);

        const dishMesh = makeMesh(`ingot_${n}_top_rim`, dishGeo, matScale);
        dishMesh.position.set(0, L.barH * 0.5 + 0.001 * S, 0);
        barGroup.add(dishMesh);

        const plateMesh = markNamedPart(makeMesh(`ingot_${n}_hallmark_plate`, plateGeo, matBrass));
        plateMesh.position.set(0, L.barH * 0.5 + 0.005 * S, 0);
        barGroup.add(plateMesh);

        if (slot.exposedTop) {
            mountSurfaceDecal(`ingot_${n}_hallmark_decal`, plateMesh, matHallmarkDecal, [L.plateW * 0.84, L.plateL * 0.84], {
                face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: barGroup
            });
        }

        const endZ = L.barL * 0.43;
        const lugF = makeMesh(`ingot_${n}_end_lug_f`, lugGeo, matScale);
        lugF.position.set(0, -L.barH * 0.04, endZ);
        lugF.rotation.x = 0.26;
        barGroup.add(lugF);

        const lugB = makeMesh(`ingot_${n}_end_lug_b`, lugGeo, matScale);
        lugB.position.set(0, -L.barH * 0.04, -endZ);
        lugB.rotation.x = -0.26;
        barGroup.add(lugB);

        const flankX = L.barW * 0.42;
        const ribL = makeMesh(`ingot_${n}_flank_rib_l`, ribGeo, matScale);
        ribL.position.set(flankX, -L.barH * 0.06, 0);
        ribL.rotation.z = -0.24;
        barGroup.add(ribL);

        const ribR = makeMesh(`ingot_${n}_flank_rib_r`, ribGeo, matScale);
        ribR.position.set(-flankX, -L.barH * 0.06, 0);
        ribR.rotation.z = 0.24;
        barGroup.add(ribR);

        const emberF = makeMesh(`ingot_${n}_ember_inlay_f`, emberGeo, matEmber, false);
        emberF.position.set(0, L.barH * 0.20, L.barL * 0.405);
        emberF.rotation.x = 0.28;
        barGroup.add(emberF);

        const emberB = makeMesh(`ingot_${n}_ember_inlay_b`, emberGeo, matEmber, false);
        emberB.position.set(0, L.barH * 0.20, -L.barL * 0.405);
        emberB.rotation.x = -0.28;
        barGroup.add(emberB);

        const pipX = L.topDishW * 0.46;
        const pipZ = L.topDishL * 0.46;
        const pipY = L.barH * 0.5 + 0.008 * S;
        for (const [pi, px, pz] of [
            [1, -pipX, -pipZ],
            [2, pipX, -pipZ],
            [3, pipX, pipZ],
            [4, -pipX, pipZ]
        ]) {
            const pip = makeMesh(`ingot_${n}_corner_pip_${pi}`, pipGeo, matBrass);
            pip.position.set(px, pipY, pz);
            barGroup.add(pip);
        }

        const chip1 = makeMesh(`ingot_${n}_forge_scale_1`, chipGeo, matScale);
        chip1.position.set(L.barW * 0.41, L.barH * 0.14, L.barL * 0.22);
        chip1.rotation.set(0.05, 0.18 + (rand() - 0.5) * 0.08, -0.32);
        barGroup.add(chip1);

        const chip2 = makeMesh(`ingot_${n}_forge_scale_2`, chipGeo, matScale);
        chip2.position.set(-L.barW * 0.41, -L.barH * 0.12, -L.barL * 0.18);
        chip2.rotation.set(-0.04, -0.15 + (rand() - 0.5) * 0.08, 0.28);
        barGroup.add(chip2);
    });

    bodyGeo.dispose();
    dishGeo.dispose();
    plateGeo.dispose();
    lugGeo.dispose();
    ribGeo.dispose();
    emberGeo.dispose();
    pipGeo.dispose();
    chipGeo.dispose();

    if (hasBindingStrap) {
        const strapZPositions = [-L.barL * 0.23, L.barL * 0.23];
        let strapProfile = [];
        let bucklePos = [0, 0];
        let buckleRotZ = 0;

        if (stackCount === 1) {
            const wBot = L.barW * 0.5 + 0.004 * S;
            const wTop = L.barW * 0.37 + 0.004 * S;
            const yBot = 0.005 * S;
            const yTop = L.barH + 0.011 * S;
            strapProfile = [
                [-wBot, yBot], [0, yBot], [wBot, yBot],
                [wTop, yTop], [0, yTop + 0.002 * S], [-wTop, yTop]
            ];
            bucklePos = [wBot * 0.88, L.barH * 0.54];
            buckleRotZ = -0.24;
        } else if (stackCount === 2) {
            const wBot = L.barW + L.stackGap * 0.5 + 0.005 * S;
            const wTop = L.barW * 0.87 + L.stackGap * 0.5 + 0.005 * S;
            const yBot = 0.005 * S;
            const yTop = L.barH + 0.011 * S;
            strapProfile = [
                [-wBot, yBot], [0, yBot], [wBot, yBot],
                [wTop, yTop], [0, yTop + 0.002 * S], [-wTop, yTop]
            ];
            bucklePos = [wBot * 0.94, L.barH * 0.54];
            buckleRotZ = -0.24;
        } else {
            const wBot = L.barW + L.stackGap * 0.5 + 0.005 * S;
            const wMid = L.barW * 0.86 + L.stackGap * 0.5 + 0.005 * S;
            const wUpper = L.barW * 0.50 + 0.006 * S;
            const wTop = L.barW * 0.37 + 0.005 * S;
            const yBot = 0.005 * S;
            const yMid = L.barH + 0.004 * S;
            const yTop = L.barH * 2.0 + 0.009 * S;
            strapProfile = [
                [-wBot, yBot], [0, yBot], [wBot, yBot],
                [wMid, yMid], [wUpper, yMid + 0.018 * S],
                [wTop, yTop], [0, yTop + 0.002 * S], [-wTop, yTop],
                [-wUpper, yMid + 0.018 * S], [-wMid, yMid]
            ];
            bucklePos = [(wMid + wUpper) * 0.5 + 0.004 * S, yMid + 0.012 * S];
            buckleRotZ = -0.58;
        }

        const buckleFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.016 * S, 0.032 * S, 0.036 * S, 0.006 * S, 0.006 * S, 0.002 * S, { upAxis: '+x' }));
        const bucklePinGeo = makeRoundedBox(0.006 * S, 0.022 * S, 0.006 * S, 0.002 * S, 1, 2.2);
        const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);

        strapZPositions.forEach((sz, si) => {
            const idx = si + 1;
            const pts3D = strapProfile.map(([px, py]) => [px, py, sz]);
            const strapGeo = makeTaperedTube(pts3D, 0.0065 * S, 24, 6, {
                profile: 'strap', aspect: 2.3, closed: true, normalHint: [0, 0, 1]
            });
            animGroup.add(markNamedPart(makeMesh(`ingot_binding_strap_${idx}`, strapGeo, matLeather)));
            strapGeo.dispose();

            const buckle = makeMesh(`ingot_strap_buckle_${idx}`, buckleFrameGeo, matBrass);
            buckle.position.set(bucklePos[0], bucklePos[1], sz);
            buckle.rotation.z = buckleRotZ;
            animGroup.add(buckle);

            const pin = makeMesh(`ingot_strap_pin_${idx}`, bucklePinGeo, matBrass);
            pin.position.set(bucklePos[0] + 0.004 * S, bucklePos[1], sz);
            pin.rotation.z = buckleRotZ;
            animGroup.add(pin);

            const r1 = makeMesh(`ingot_strap_rivet_${idx}_a`, rivetGeo, matBrass);
            r1.position.set(-bucklePos[0] * 0.96, bucklePos[1], sz);
            animGroup.add(r1);

            const r2 = makeMesh(`ingot_strap_rivet_${idx}_b`, rivetGeo, matBrass);
            r2.position.set(0, L.totalH + 0.012 * S, sz);
            animGroup.add(r2);
        });

        buckleFrameGeo.dispose();
        bucklePinGeo.dispose();
        rivetGeo.dispose();

        const tagW = 0.056 * S;
        const tagH = 0.044 * S;
        const tagThick = 0.008 * S;
        const tagX = bucklePos[0] + 0.014 * S;
        const tagY = Math.max(0.032 * S, bucklePos[1] - 0.022 * S);
        const tagZ = strapZPositions[1] + 0.022 * S;

        const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(tagThick, tagH, tagW, 0.003 * S, 1, 2.4));
        const tagMesh = markNamedPart(makeMesh('ingot_foundry_tag', tagGeo, matLeather));
        tagMesh.position.set(tagX, tagY, tagZ);
        tagMesh.rotation.set(0.08, -0.18, buckleRotZ * 0.65);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('ingot_foundry_tag_decal', tagMesh, matTagDecal, [tagW * 0.86, tagH * 0.84], {
            face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        const ringPts = [];
        for (let k = 0; k < 10; k++) {
            const a = (k / 10) * Math.PI * 2;
            ringPts.push([
                bucklePos[0] + 0.006 * S + Math.cos(a) * 0.009 * S,
                bucklePos[1] - 0.006 * S + Math.sin(a) * 0.009 * S,
                strapZPositions[1] + 0.012 * S
            ]);
        }
        const tagRingGeo = makeTaperedTube(ringPts, 0.0028 * S, 10, 6, { closed: true });
        animGroup.add(makeMesh('ingot_tag_ring', tagRingGeo, matBrass));
        tagRingGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_ingot_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}