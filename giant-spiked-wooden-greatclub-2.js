// Asset: giant_spiked_wooden_greatclub | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Two-handed chunky vinyl_chibi spiked ironwood greatclub with riveted bands, asymmetric burls, ember core & skinned tassel.

export const meta = {
    id: 'giant_spiked_wooden_greatclub',
    name: 'Giant Spiked Wooden Greatclub',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'heavy_blunt', 'energy_core'],
    sceneTags: ['weapon', 'club', 'greatclub', 'spiked', 'wooden', 'orc', 'barbarian', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        clubLength: { type: 'number', group: 'proportion', default: 0.98, min: 0.78, max: 1.18, step: 0.08 },
        headGirth: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.08 },
        spikeRows: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Warlord Greatclub', values: { rarity: 'epic', accentColor: '', clubLength: 0.98, headGirth: 1.0, spikeRows: 3, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Raider Cudgel', values: { rarity: 'rare', accentColor: '', clubLength: 0.78, headGirth: 0.84, spikeRows: 2, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Colossus Kanabo', values: { rarity: 'legendary', accentColor: '', clubLength: 1.18, headGirth: 1.20, spikeRows: 4, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember-Branded Greatclub', values: { rarity: 'epic', accentColor: '#FF6B00', clubLength: 1.04, headGirth: 1.04, spikeRows: 3, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ironbound Maul', values: { rarity: 'legendary', accentColor: '#FF9E2C', clubLength: 0.86, headGirth: 1.22, spikeRows: 4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['orc_warlord_berserker', 'spiked_iron_buckler', 'barbarian_bone_pauldrons', 'dungeon_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeSmoothBlob,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const clubLength = clamp(options.clubLength, 0.78, 1.18, 0.98);
    const headGirth = clamp(options.headGirth, 0.82, 1.22, 1.0);
    const spikeRows = clampInt(options.spikeRows, 2, 4, 3);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, clubLength, headGirth, spikeRows, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { wood: '#8F6039', woodDark: '#5C3B20', iron: '#434B56', steel: '#B4C0CC', brass: '#9E8864', grip: '#4E3422', tassel: '#3B6E52', glow: '#49C5FF' },
        epic: { wood: '#7B4E2D', woodDark: '#4D2E18', iron: '#3A414A', steel: '#B8C4D0', brass: '#C89646', grip: '#5A3A22', tassel: '#B8343E', glow: '#FF7A1A' },
        legendary: { wood: '#663E24', woodDark: '#3E2314', iron: '#31363F', steel: '#D0DBE6', brass: '#D8A648', grip: '#4A2D1A', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.34 * S,
        rGrip: 0.028 * S,
        collarW: 0.165 * S * Math.sqrt(headGirth),
        collarThickX: 0.088 * S,
        clubLen: clubLength * S,
        rNeck: 0.044 * S,
        rBelly: 0.132 * S * headGirth,
        rCrown: 0.104 * S * headGirth,
        spikeRows,
        spikeLen: 0.082 * S * (0.9 + 0.12 * headGirth),
        rSpikeBase: 0.022 * S
    });

    const matWood = makeMat('mat_club_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'bark', weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_club_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.80, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_club_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_club_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_club_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matLeather = makeMat('mat_club_leather', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_club_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matEmber = makeMat('mat_club_ember', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_club_wood) matByName.mat_club_wood.color.set(p.wood);
        if (matByName.mat_club_wood_dark) matByName.mat_club_wood_dark.color.set(p.woodDark);
        if (matByName.mat_club_iron) matByName.mat_club_iron.color.set(p.iron);
        if (matByName.mat_club_steel) matByName.mat_club_steel.color.set(p.steel);
        if (matByName.mat_club_brass) matByName.mat_club_brass.color.set(p.brass);
        if (matByName.mat_club_tassel) matByName.mat_club_tassel.color.set(p.tassel);
        if (matByName.mat_club_ember) {
            matByName.mat_club_ember.color.set(g);
            setDayEmissive(matByName.mat_club_ember, g, 0.30);
            setNightEmissive(matByName.mat_club_ember, g, 1.45);
        }
    });

    // 1. Two-handed leather-wrapped ergonomic grip & pommel
    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matIron, gem: matEmber }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Heavy iron pommel counterweight ring + skinned warband tassel
    const ringGeo = new THREE.TorusGeometry(0.025 * S, 0.007 * S, 6, 12);
    const pommelRing = makeMesh('club_pommel_ring', ringGeo, matBrass);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.014 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.020 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('club_trophy_tassel', [
        [0, 0, 0], [0.010 * S, -0.068 * S, -0.012 * S], [0.016 * S, -0.142 * S, -0.018 * S]
    ], [0.018 * S, 0.028 * S, 0.009 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 2. Forged iron collar guard separating grip from timber shaft
    const collarY = gripRes.topY + 0.028 * S;
    const hw = L.collarW * 0.5;
    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.020 * S], [-hw * 0.68, -0.032 * S], [0, -0.046 * S],
        [hw * 0.68, -0.032 * S], [hw, 0.020 * S], [hw * 0.84, 0.056 * S],
        [hw * 0.36, 0.044 * S], [0, 0.060 * S], [-hw * 0.36, 0.044 * S], [-hw * 0.84, 0.056 * S]
    ], L.collarThickX, 0.013 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.14);
    const collarMesh = markNamedPart(makeMesh('club_iron_collar', collarGeo, matIron));
    collarMesh.position.set(0, collarY, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarThickX * 0.78, 0.050 * S, 0.042 * S, 0.012 * S, 2, 2.5));
        const lug = makeMesh(`collar_lug_${sz > 0 ? 'f' : 'b'}`, lugGeo, matBrass);
        lug.position.set(0, collarY + 0.014 * S, sz * (hw - 0.014 * S));
        animGroup.add(lug);
        lugGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`collar_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
            riv.position.set(sx * (L.collarThickX * 0.50), collarY + 0.006 * S, sz * (hw * 0.52));
            animGroup.add(riv);
        }
    }

    // 3. Sculpted gnarled ironwood greatclub body (watertight multi-station lathe)
    const clubBaseY = collarY + 0.032 * S;
    const clubTopY = clubBaseY + L.clubLen;

    const evalClubRadius = (t) => {
        if (t <= 0.18) return L.rNeck + (L.rBelly * 0.54 - L.rNeck) * (t / 0.18);
        if (t <= 0.62) {
            const u = (t - 0.18) / 0.44;
            return L.rBelly * (0.54 + 0.46 * Math.sin(u * Math.PI * 0.5));
        }
        if (t <= 0.88) {
            const u = (t - 0.62) / 0.26;
            return L.rBelly + (L.rCrown - L.rBelly) * u * u;
        }
        const u = (t - 0.88) / 0.12;
        return L.rCrown * Math.max(0.28, Math.cos(u * Math.PI * 0.42));
    };

    const clubPairs = [[0, 0]];
    const steps = 16;
    for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const grainWave = Math.sin(t * Math.PI * 5.0) * 0.004 * S;
        clubPairs.push([Math.max(0.02 * S, evalClubRadius(t) + grainWave), t * L.clubLen]);
    }
    clubPairs.push([0, L.clubLen]);

    const clubGeo = makeLatheProfile(clubPairs, 14, [0.96, 1.0, 1.06], 28);
    const clubMesh = markNamedPart(makeMesh('club_timber_head', clubGeo, matWood));
    clubMesh.position.set(0, clubBaseY, 0);
    animGroup.add(clubMesh);
    clubGeo.dispose();

    // Asymmetric organic wooden burls/knots embedded into the trunk
    const burlSpecs = [
        { t: 0.34, ang: 0.55, r: 0.034 * S, sy: 1.35 },
        { t: 0.56, ang: 2.35, r: 0.042 * S, sy: 1.25 },
        { t: 0.74, ang: -1.15, r: 0.038 * S, sy: 1.15 }
    ];
    for (const [idx, b] of burlSpecs.entries()) {
        const bRad = evalClubRadius(b.t);
        const burlGeo = makeSmoothBlob(b.r, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 2.4, scaleX: 1.0, scaleY: b.sy, scaleZ: 0.85, seed: 31 + idx * 17 });
        const burl = makeMesh(`club_wood_burl_${idx + 1}`, burlGeo, matWoodDark);
        burl.position.set(
            Math.sin(b.ang) * (bRad * 0.84) * 0.96,
            clubBaseY + b.t * L.clubLen,
            Math.cos(b.ang) * (bRad * 0.84) * 1.06
        );
        burl.rotation.set((rand() - 0.5) * 0.25, b.ang, (rand() - 0.5) * 0.25);
        animGroup.add(burl);
        burlGeo.dispose();
    }

    // 4. Heavy riveted iron hoop bands & longitudinal iron splints
    const bandFracs = L.spikeRows >= 4 ? [0.24, 0.50, 0.74, 0.90] : L.spikeRows === 3 ? [0.26, 0.56, 0.86] : [0.34, 0.76];
    const bandH = 0.056 * S;
    for (const [bi, frac] of bandFracs.entries()) {
        const rInner = evalClubRadius(frac) - 0.008 * S;
        const rOuter = evalClubRadius(frac) + 0.015 * S;
        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rInner, -bandH * 0.5],
            [rOuter - 0.004 * S, -bandH * 0.5],
            [rOuter, -bandH * 0.34],
            [rOuter, bandH * 0.34],
            [rOuter - 0.004 * S, bandH * 0.5],
            [rInner, bandH * 0.5]
        ], 14, [0.96, 1.0, 1.06], 24), 0.12);
        const bandMesh = markNamedPart(makeMesh(`club_iron_band_${bi + 1}`, bandGeo, bi === bandFracs.length - 1 ? matBrass : matIron));
        bandMesh.position.set(0, clubBaseY + frac * L.clubLen, 0);
        animGroup.add(bandMesh);
        bandGeo.dispose();
    }

    // Four forged longitudinal iron reinforcement splints
    const splintY0 = clubBaseY + 0.20 * L.clubLen;
    const splintY1 = clubBaseY + 0.84 * L.clubLen;
    const splintLen = splintY1 - splintY0;
    const splintGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, splintLen, 0.018 * S, 0.005 * S, 2, 2.4));
    for (let si = 0; si < 4; si++) {
        const ang = (si * Math.PI * 0.5) + Math.PI * 0.25;
        const rMid = evalClubRadius(0.54);
        const splint = makeMesh(`club_iron_splint_${si + 1}`, splintGeo, matIron);
        splint.position.set(
            Math.sin(ang) * (rMid * 0.96 + 0.004 * S),
            (splintY0 + splintY1) * 0.5,
            Math.cos(ang) * (rMid * 1.06 + 0.004 * S)
        );
        splint.rotation.set(0, ang, 0);
        animGroup.add(splint);
    }
    splintGeo.dispose();

    // 5. Forged faceted iron spikes (staggered rows driven by spikeRows)
    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.022 * S],
        [L.rSpikeBase * 1.38, -0.022 * S],
        [L.rSpikeBase * 1.42, 0.006 * S],
        [L.rSpikeBase * 0.95, 0.014 * S],
        [L.rSpikeBase * 0.58, L.spikeLen * 0.54],
        [0.004 * S, L.spikeLen],
        [0, L.spikeLen + 0.004 * S]
    ], 4, null, 20)), 0.16);

    const spikesPerRow = 6;
    const rowStartT = 0.34;
    const rowEndT = 0.82;
    for (let r = 0; r < L.spikeRows; r++) {
        const frac = L.spikeRows === 1 ? 0.58 : rowStartT + (rowEndT - rowStartT) * (r / (L.spikeRows - 1));
        const yRow = clubBaseY + frac * L.clubLen;
        const rSurf = evalClubRadius(frac);
        const stagger = (r % 2) * (Math.PI / spikesPerRow);

        for (let k = 0; k < spikesPerRow; k++) {
            const ang = stagger + (k / spikesPerRow) * Math.PI * 2;
            const nx = Math.sin(ang) * 0.96;
            const nz = Math.cos(ang) * 1.06;
            const spike = makeMesh(`club_spike_r${r + 1}_${k + 1}`, spikeGeo, matSteel);
            spike.position.set(nx * (rSurf - 0.004 * S), yRow, nz * (rSurf - 0.004 * S));
            const dir = new THREE.Vector3(nx, 0.14 + (rand() - 0.5) * 0.06, nz).normalize();
            spike.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
            animGroup.add(spike);
        }
    }
    spikeGeo.dispose();

    // Heavy iron crown cap + oversized top finisher spike
    const crownCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S],
        [L.rCrown * 0.94, -0.018 * S],
        [L.rCrown * 1.02, 0.012 * S],
        [L.rCrown * 0.72, 0.044 * S],
        [L.rCrown * 0.32, 0.056 * S],
        [0, 0.058 * S]
    ], 12, [0.96, 1.0, 1.06], 24), 0.14);
    const crownCap = markNamedPart(makeMesh('club_crown_cap', crownCapGeo, matIron));
    crownCap.position.set(0, clubTopY - 0.018 * S, 0);
    animGroup.add(crownCap);
    crownCapGeo.dispose();

    const crownSpikeH = L.spikeLen * 1.32;
    const crownSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.015 * S],
        [L.rSpikeBase * 1.65, -0.015 * S],
        [L.rSpikeBase * 1.55, 0.018 * S],
        [L.rSpikeBase * 0.76, crownSpikeH * 0.55],
        [0.005 * S, crownSpikeH],
        [0, crownSpikeH + 0.006 * S]
    ], 4, null, 20)), 0.16);
    const crownSpike = markNamedPart(makeMesh('club_crown_spike', crownSpikeGeo, matSteel));
    crownSpike.position.set(0, clubTopY + 0.030 * S, 0);
    animGroup.add(crownSpike);
    crownSpikeGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
        const ang = ci * Math.PI * 0.5;
        const cRiv = makeMesh(`crown_rivet_${ci + 1}`, rivetGeo, matBrass);
        cRiv.position.set(Math.sin(ang) * L.rCrown * 0.68, clubTopY + 0.022 * S, Math.cos(ang) * L.rCrown * 0.72);
        animGroup.add(cRiv);
    }
    rivetGeo.dispose();

    // 6. Front +Z riveted warband crest plate with crisp 256px canvas decal
    const crestT = 0.62;
    const crestY = clubBaseY + crestT * L.clubLen;
    const crestZ = evalClubRadius(crestT) * 1.06 + 0.008 * S;
    const crestPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.112 * S, 0.118 * S, 0.028 * S, 0.008 * S, 2, 2.5));
    const crestPlate = markNamedPart(makeMesh('club_warband_plate', crestPlateGeo, matIron));
    crestPlate.position.set(0, crestY, crestZ);
    animGroup.add(crestPlate);
    crestPlateGeo.dispose();

    const warbandDecalMat = makeCanvasDecal('mat_club_warband_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.16);
        ctx2d.lineTo(w * 0.76, h * 0.44);
        ctx2d.lineTo(w * 0.62, h * 0.82);
        ctx2d.lineTo(w * 0.50, h * 0.66);
        ctx2d.lineTo(w * 0.38, h * 0.82);
        ctx2d.lineTo(w * 0.24, h * 0.44);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.iron;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.39, h * 0.46, w * 0.065, 0, Math.PI * 2);
        ctx2d.arc(w * 0.61, h * 0.46, w * 0.065, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.28 });
    mountSurfaceDecal('club_warband_sigil', crestPlate, warbandDecalMat, [0.088 * S, 0.088 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 7. Standard energy core_pivot seated in a forged collar cradle + localized ember runes
    const coreY = clubBaseY + 0.14 * L.clubLen;
    const coreZ = evalClubRadius(0.14) * 1.06 + 0.016 * S;
    const coreBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.072 * S, 0.036 * S, 0.010 * S, 2, 2.5));
    const coreBezel = makeMesh('club_core_bezel', coreBezelGeo, matBrass);
    coreBezel.position.set(0, coreY, coreZ - 0.010 * S);
    animGroup.add(coreBezel);
    coreBezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, coreZ + 0.008 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    corePivot.add(makeMesh('club_ember_core', gemGeo, matEmber, false));
    gemGeo.dispose();

    // Localized ember fissures on opposite flanks for night readability (<= 10% accent budget)
    const fissureGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.014 * S, 0.078 * S, 0.016 * S, 0.003 * S, 1, 2.2)));
    for (const sx of [-1, 1]) {
        const rFiss = evalClubRadius(0.46) * 0.96;
        const fissure = makeMesh(`club_ember_fissure_${sx > 0 ? 'l' : 'r'}`, fissureGeo, matEmber, false);
        fissure.position.set(sx * (rFiss + 0.002 * S), clubBaseY + 0.46 * L.clubLen, -0.012 * S);
        fissure.rotation.set(0, 0, sx * 0.14);
        animGroup.add(fissure);
    }
    fissureGeo.dispose();

    // 8. Standard handheld_weapon sockets & analytical capsule collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.115 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, clubTopY + 0.030 * S + crownSpikeH, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}