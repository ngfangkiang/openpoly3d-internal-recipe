// Asset: runic_frost_battle_axe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
// 5-Layer Hero Anatomy: Sculpted Haft -> Forged Socket/Langets -> Twin/Poll Frost Blades -> Core Pivot Crystal -> Skinned Pommel Tassel

export const meta = {
    id: 'runic_frost_battle_axe',
    name: 'Runic Frost Battle Axe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'axe', 'battle_axe', 'frost', 'runic', 'nordic', 'dwarf', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        haftLength: { type: 'number', group: 'proportion', default: 1.06, min: 0.86, max: 1.24, step: 0.06 },
        bladeSpan: { type: 'number', group: 'proportion', default: 0.46, min: 0.36, max: 0.56, step: 0.04 },
        doubleBit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Glacial Runeforge Twin-Axe', values: { rarity: 'legendary', accentColor: '', haftLength: 1.06, bladeSpan: 0.46, doubleBit: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Skirmisher Frost Hatchet', values: { rarity: 'rare', accentColor: '', haftLength: 0.86, bladeSpan: 0.36, doubleBit: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Jotunn Great-Cleaver', values: { rarity: 'legendary', accentColor: '', haftLength: 1.24, bladeSpan: 0.56, doubleBit: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Bifrost Night-Awakened', values: { rarity: 'epic', accentColor: '#00E5FF', haftLength: 1.10, bladeSpan: 0.48, doubleBit: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'War-Spike Poll Axe', values: { rarity: 'epic', accentColor: '#5EEAD4', haftLength: 1.00, bladeSpan: 0.44, doubleBit: false, nightMode: false, scale: 1.02 } }
    },
    relatedAssets: ['frost_viking_shield', 'nordic_berserker_hero', 'ice_rune_warhammer', 'frost_shrine_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeGroup, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeDiamondBlade,
        makeSmoothBlob, makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const haftLength = clamp(options.haftLength, 0.86, 1.24, 1.06);
    const bladeSpan = clamp(options.bladeSpan, 0.36, 0.56, 0.46);
    const doubleBit = options.doubleBit !== undefined ? Boolean(options.doubleBit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, haftLength, bladeSpan, doubleBit, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { steel: '#B4C8DC', iron: '#3A434E', trim: '#9AA8B8', wood: '#62422B', leather: '#422C1E', fur: '#C8D6E2', ice: '#8CE2FA', glow: '#38BDF8' },
        epic: { steel: '#BAC8E0', iron: '#333A4A', trim: '#8C7EB0', wood: '#4F3629', leather: '#362432', fur: '#D4DCE8', ice: '#7EE8FA', glow: '#22D3EE' },
        legendary: { steel: '#C8DCEE', iron: '#353F4B', trim: '#D4B475', wood: '#5A3A24', leather: '#3E281B', fur: '#E4EEF6', ice: '#A6F0FF', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const upperLen = (haftLength - 0.30) * S;
    const headY = upperLen - 0.14 * S;
    const crownH = 0.21 * S;
    const L = strictLayout({
        S,
        doubleBit,
        rGrip: 0.026 * S,
        gripLen: 0.26 * S,
        rShaft: 0.025 * S,
        shaftTopY: upperLen,
        offhandY: Math.min(headY - 0.24 * S, 0.26 * S),
        headY,
        socketW: 0.088 * S,
        socketH: 0.20 * S,
        socketD: 0.105 * S,
        bladeReach: bladeSpan * 0.56 * S,
        bladeH: bladeSpan * 0.72 * S,
        bladeThickX: 0.044 * S,
        cheekThickX: 0.060 * S,
        crownBaseY: upperLen - 0.02 * S,
        crownH,
        tipY: upperLen - 0.02 * S + crownH,
        rCore: 0.042 * S,
        rRivet: 0.011 * S
    });

    const matSteel = makeMat('mat_axe_steel', 'primary_surface', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset });
    const matIron = makeMat('mat_axe_iron', 'metal_hardware', { color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, weathering: roleProfile.weatheringPreset });
    const matTrim = makeMat('mat_axe_trim', 'metal_hardware', { color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matWood = makeMat('mat_axe_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.03, microKind: 'wood' });
    const matLeather = makeMat('mat_axe_leather', 'secondary_trim', { color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matFur = makeMat('mat_axe_fur', 'cloth_accent', { color: pal.fur, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matIce = makeMat('mat_axe_ice', 'stone_mineral', { color: pal.ice, roughness: 0.14, metalness: 0.16 });
    const matCrystal = makeMat('mat_axe_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const runeDecalMat = makeCanvasDecal('mat_axe_rune_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.fillStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, h * 0.12);
        ctx2d.lineTo(cx, h * 0.88);
        ctx2d.moveTo(cx, h * 0.24);
        ctx2d.lineTo(w * 0.74, h * 0.42);
        ctx2d.lineTo(cx, h * 0.58);
        ctx2d.moveTo(cx, h * 0.28);
        ctx2d.lineTo(w * 0.26, h * 0.46);
        ctx2d.moveTo(cx, h * 0.54);
        ctx2d.lineTo(w * 0.72, h * 0.74);
        ctx2d.moveTo(cx, h * 0.58);
        ctx2d.lineTo(w * 0.28, h * 0.78);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.10, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, roughness: 0.18, metalness: 0.15, alphaTest: 0.25,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_axe_steel) matByName.mat_axe_steel.color.set(p.steel);
        if (matByName.mat_axe_iron) matByName.mat_axe_iron.color.set(p.iron);
        if (matByName.mat_axe_trim) matByName.mat_axe_trim.color.set(p.trim);
        if (matByName.mat_axe_wood) matByName.mat_axe_wood.color.set(p.wood);
        if (matByName.mat_axe_leather) matByName.mat_axe_leather.color.set(p.leather);
        if (matByName.mat_axe_fur) matByName.mat_axe_fur.color.set(p.fur);
        if (matByName.mat_axe_ice) matByName.mat_axe_ice.color.set(p.ice);
        if (matByName.mat_axe_crystal) {
            matByName.mat_axe_crystal.color.set(g);
            setDayEmissive(matByName.mat_axe_crystal, g, 0.35);
            setNightEmissive(matByName.mat_axe_crystal, g, 1.50);
        }
        if (matByName.mat_axe_rune_decal) {
            setDayEmissive(matByName.mat_axe_rune_decal, g, 0.30);
            setNightEmissive(matByName.mat_axe_rune_decal, g, 1.40);
        }
    });

    // Layer 1: Lower Ergonomic Grip, Sculpted Wood Haft & Offhand Wrap
    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matTrim, gem: matCrystal }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'axe_lower_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelCollarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.044 * S, -0.018 * S], [0.044 * S, -0.018 * S],
        [0.052 * S, 0.012 * S], [0, 0.026 * S], [-0.052 * S, 0.012 * S]
    ], 0.056 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const pommelCollar = markNamedPart(makeMesh('axe_pommel_guard', pommelCollarGeo, matIron));
    pommelCollar.position.set(0, gripRes.pommelBottomY + 0.036 * S, 0);
    animGroup.add(pommelCollar);
    pommelCollarGeo.dispose();

    const shaftStart = gripRes.topY - 0.02 * S;
    const shaftSpan = L.shaftTopY - shaftStart;
    const shaftGeo = makeLatheProfile([
        [0, shaftStart],
        [L.rShaft * 0.94, shaftStart],
        [L.rShaft * 1.06, shaftStart + shaftSpan * 0.16],
        [L.rShaft * 0.96, shaftStart + shaftSpan * 0.42],
        [L.rShaft * 1.08, shaftStart + shaftSpan * 0.68],
        [L.rShaft * 1.24, shaftStart + shaftSpan * 0.88],
        [L.rShaft * 1.12, L.shaftTopY],
        [0, L.shaftTopY]
    ], 14, [0.92, 1.0, 1.12]);
    const shaftMesh = markNamedPart(makeMesh('axe_wood_haft', shaftGeo, matWood));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const wrapY0 = L.offhandY - 0.085 * S;
    const wrapY1 = L.offhandY + 0.085 * S;
    const offhandWrapGeo = wrapRibbonOnSurface(L.rShaft * 1.06, wrapY0, wrapY1, {
        turns: 4.5, samples: 48, thickness: 0.006 * S, width: 0.024 * S, embed: 0.002 * S, profile: 'strap'
    });
    const offhandWrap = markNamedPart(makeMesh('axe_offhand_wrap', offhandWrapGeo, matLeather));
    animGroup.add(offhandWrap);
    offhandWrapGeo.dispose();

    const ferruleGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rShaft * 1.28, -0.016 * S],
        [L.rShaft * 1.38, 0], [L.rShaft * 1.28, 0.016 * S], [0, 0.016 * S]
    ], 14, [0.95, 1.0, 1.14]);
    for (const [idx, fy] of [wrapY0 - 0.006 * S, wrapY1 + 0.006 * S].entries()) {
        const fer = makeMesh(`axe_shaft_ferrule_${idx}`, ferruleGeo, matTrim);
        fer.position.set(0, fy, 0);
        animGroup.add(fer);
    }
    ferruleGeo.dispose();

    // Asymmetric Fur Pelt Collar below Axe Head
    const furCollarGroup = markNamedPart(makeGroup('axe_fur_collar'));
    furCollarGroup.position.set(0, L.headY - L.socketH * 0.56, 0);
    furCollarGroup.rotation.set(0.06, 0, -0.05);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.25;
        const tuftGeo = makeSmoothBlob(0.028 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.6, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.15, seed: 41 + i * 7 });
        const tuft = makeMesh(`axe_fur_tuft_${i}`, tuftGeo, matFur);
        tuft.position.set(Math.cos(ang) * 0.032 * S, (rand() - 0.5) * 0.008 * S, Math.sin(ang) * 0.036 * S);
        tuft.rotation.set((rand() - 0.5) * 0.12, ang, (rand() - 0.5) * 0.12);
        furCollarGroup.add(tuft);
        tuftGeo.dispose();
    }
    const cinchGeo = makeLatheProfile([
        [0, -0.010 * S], [0.050 * S, -0.010 * S], [0.054 * S, 0], [0.050 * S, 0.010 * S], [0, 0.010 * S]
    ], 14, [0.95, 1.0, 1.08]);
    const cinchMesh = makeMesh('axe_fur_cinch', cinchGeo, matLeather);
    cinchMesh.position.set(0, -0.016 * S, 0);
    furCollarGroup.add(cinchMesh);
    cinchGeo.dispose();
    animGroup.add(furCollarGroup);

    // Layer 2: Forged Iron Head Socket, Cheek-Straps (Langets) & Rivets
    const headGroup = markNamedPart(makeGroup('axe_head_assembly'));
    animGroup.add(headGroup);

    const socketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.socketW, L.socketH, L.socketD, 0.016 * S, { segments: 2, smoothness: 2.5, taper: 1.12 }), 0.14);
    const socketMesh = markNamedPart(makeMesh('axe_head_socket', socketGeo, matIron));
    socketMesh.position.set(0, L.headY, 0);
    headGroup.add(socketMesh);
    socketGeo.dispose();

    const collarBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.socketW * 1.08, 0.030 * S, L.socketD * 1.08, 0.008 * S, 2, 2.5), 0.14);
    for (const [idx, sy] of [-1, 1].entries()) {
        const band = makeMesh(`axe_socket_band_${idx}`, collarBandGeo, matTrim);
        band.position.set(0, L.headY + sy * (L.socketH * 0.44), 0);
        headGroup.add(band);
    }
    collarBandGeo.dispose();

    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.19 * S, 0.036 * S, 0.005 * S, 2, 2.4), 0.12);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const langet = makeMesh(`axe_langet_${tag}`, langetGeo, matIron);
        langet.position.set(sx * (L.rShaft * 0.96), L.headY - L.socketH * 0.72, 0);
        headGroup.add(langet);
        for (const [ri, ry] of [-0.055 * S, 0.010 * S, 0.065 * S].entries()) {
            const riv = makeMesh(`axe_langet_rivet_${tag}_${ri}`, rivetGeo, matTrim);
            riv.position.set(sx * (L.rShaft * 0.96 + 0.008 * S), L.headY - L.socketH * 0.72 + ry, 0);
            headGroup.add(riv);
        }
    }
    langetGeo.dispose();

    // Layer 3: Sculpted Frost Bearded Blade(s) + Cheek Plates + Ice Crystals + Rune Decals
    const buildBeardedBlade = (sideSign, reachScale, heightScale, tag) => {
        const r = L.bladeReach * reachScale;
        const h = L.bladeH * heightScale;
        const bladePts = [
            [0.018 * S, -h * 0.24],
            [r * 0.46, -h * 0.34],
            [r * 0.78, -h * 0.56],
            [r * 0.98, -h * 0.36],
            [r * 1.06, 0.0],
            [r * 0.96, h * 0.38],
            [r * 0.72, h * 0.54],
            [r * 0.36, h * 0.34],
            [0.018 * S, h * 0.25]
        ];
        const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.014 * S, {
            axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
        }), 0.16);
        const bladeMesh = markNamedPart(makeMesh(`axe_blade_${tag}`, bladeGeo, matSteel));
        bladeMesh.position.set(0, L.headY, 0);
        if (sideSign < 0) bladeMesh.rotation.y = Math.PI;
        headGroup.add(bladeMesh);
        bladeGeo.dispose();

        const cheekPts = [
            [0.012 * S, -h * 0.20],
            [r * 0.42, -h * 0.26],
            [r * 0.64, -h * 0.32],
            [r * 0.72, 0.0],
            [r * 0.62, h * 0.30],
            [r * 0.36, h * 0.24],
            [0.012 * S, h * 0.21]
        ];
        const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThickX, 0.010 * S, {
            axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
        }), 0.14);
        const cheekMesh = makeMesh(`axe_cheek_${tag}`, cheekGeo, matIron);
        cheekMesh.position.set(0, L.headY, 0);
        if (sideSign < 0) cheekMesh.rotation.y = Math.PI;
        headGroup.add(cheekMesh);
        cheekGeo.dispose();

        const decalSize = Math.min(r * 0.42, h * 0.36);
        mountSurfaceDecal(`axe_rune_l_${tag}`, cheekMesh, runeDecalMat, [decalSize, decalSize], {
            face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: headGroup
        });
        mountSurfaceDecal(`axe_rune_r_${tag}`, cheekMesh, runeDecalMat, [decalSize, decalSize], {
            face: '-x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: headGroup
        });

        // Glacial frost crystal shards along upper blade crest
        for (let ci = 0; ci < 2; ci++) {
            const shardH = (0.068 - ci * 0.018) * S;
            const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(shardH * 0.46, 0)), 0.14);
            shardGeo.scale(0.62, 1.45, 0.78);
            const shard = makeMesh(`axe_frost_shard_${tag}_${ci}`, shardGeo, matIce);
            const zPos = sideSign * (r * (0.34 + ci * 0.22));
            const yPos = L.headY + h * (0.28 + ci * 0.08);
            shard.position.set((ci === 0 ? 1 : -1) * 0.006 * S, yPos, zPos);
            shard.rotation.set(sideSign * (0.35 + ci * 0.18), 0, (ci === 0 ? -0.10 : 0.10));
            headGroup.add(shard);
            shardGeo.dispose();
        }

        // Cheek rivets on both sides
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`axe_cheek_rivet_${tag}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matTrim);
            riv.position.set(sx * (L.cheekThickX * 0.50), L.headY + h * 0.10, sideSign * (r * 0.24));
            headGroup.add(riv);
        }
    };

    buildBeardedBlade(1, 1.0, 1.0, 'fwd');

    if (L.doubleBit) {
        buildBeardedBlade(-1, 0.88, 0.90, 'aft');
    } else {
        const pollReach = L.bladeReach * 0.62;
        const pollPts = [
            [0.018 * S, -0.056 * S],
            [pollReach * 0.55, -0.048 * S],
            [pollReach * 1.04, -0.018 * S],
            [pollReach * 0.96, 0.036 * S],
            [pollReach * 0.48, 0.062 * S],
            [0.018 * S, 0.058 * S]
        ];
        const pollGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pollPts, L.cheekThickX * 0.94, 0.012 * S, {
            axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
        }), 0.16);
        const pollMesh = markNamedPart(makeMesh('axe_war_spike_poll', pollGeo, matSteel));
        pollMesh.position.set(0, L.headY + 0.010 * S, 0);
        pollMesh.rotation.y = Math.PI;
        headGroup.add(pollMesh);
        pollGeo.dispose();

        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.socketW * 0.82, 0.078 * S, 0.052 * S, 0.012 * S, 2, 2.5), 0.14);
        const lugMesh = makeMesh('axe_poll_lug', lugGeo, matTrim);
        lugMesh.position.set(0, L.headY + 0.008 * S, -(L.socketD * 0.52));
        headGroup.add(lugMesh);
        lugGeo.dispose();

        const pollShardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)), 0.14);
        pollShardGeo.scale(0.65, 1.35, 0.85);
        const pollShard = makeMesh('axe_poll_frost_shard', pollShardGeo, matIce);
        pollShard.position.set(0, L.headY + 0.064 * S, -(pollReach * 0.42));
        pollShard.rotation.set(-0.42, 0, 0);
        headGroup.add(pollShard);
        pollShardGeo.dispose();
    }

    rivetGeo.dispose();

    // Layer 4: Crown Spear Finial & Central Runic Frost Core Pivot
    const crownBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.056 * S, -0.018 * S], [0.056 * S, -0.018 * S],
        [0.044 * S, 0.024 * S], [0, 0.040 * S], [-0.044 * S, 0.024 * S]
    ], L.socketW * 0.84, 0.009 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const crownBase = makeMesh('axe_crown_collar', crownBaseGeo, matTrim);
    crownBase.position.set(0, L.crownBaseY, 0);
    headGroup.add(crownBase);
    crownBaseGeo.dispose();

    const spikeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.crownH, 0.072 * S, 0.082 * S, 0.044 * S, 0.34), 0.16);
    const spikeMesh = markNamedPart(makeMesh('axe_crown_spike', spikeGeo, matSteel));
    spikeMesh.position.set(0, L.crownBaseY + 0.012 * S, 0);
    headGroup.add(spikeMesh);
    spikeGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.010 * S, 8, 16);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`axe_core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matTrim);
        bezel.position.set(sx * (L.socketW * 0.48), L.headY, 0);
        bezel.rotation.y = Math.PI * 0.5;
        headGroup.add(bezel);
    }
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.18);
    coreGeo.scale(1.48, 1.32, 0.95);
    corePivot.add(makeMesh('axe_frost_core_gem', coreGeo, matCrystal, false));
    coreGeo.dispose();

    // Layer 5: Pommel Ring & Skinned Frost Tassel
    const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
    const pommelRing = makeMesh('axe_pommel_ring', ringGeo, matTrim);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('axe_frost_tassel', [
        [0, 0, 0],
        [0.007 * S, -0.065 * S, -0.012 * S],
        [0.014 * S, -0.138 * S, -0.018 * S]
    ], [0.015 * S, 0.024 * S, 0.009 * S], matFur, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.28
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_axe_haft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(headGroup, { name: 'col_axe_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}