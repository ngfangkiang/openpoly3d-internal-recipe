// Asset: heater_shield_heraldic | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Z shield face)
export const meta = {
    id: 'heater_shield_heraldic',
    name: 'Heraldic Heater Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'heraldic_crest', 'energy_core'],
    sceneTags: ['shield', 'heater_shield', 'heraldic', 'medieval', 'paladin', 'knight', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        houseColor: { type: 'select', group: 'style', default: 'royal_crimson', options: ['royal_crimson', 'azure_griffin', 'emerald_ward', 'obsidian_knight'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldWidth: { type: 'number', group: 'proportion', default: 0.54, min: 0.44, max: 0.66, step: 0.04 },
        shieldHeight: { type: 'number', group: 'proportion', default: 0.68, min: 0.56, max: 0.82, step: 0.04 },
        crestTier: { type: 'select', group: 'structure', default: 'heraldic_boss', options: ['minimal_buckler', 'heraldic_boss', 'royal_aegis'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Crimson Heater', values: { houseColor: 'royal_crimson', accentColor: '', shieldWidth: 0.54, shieldHeight: 0.68, crestTier: 'heraldic_boss', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ranger Buckler', values: { houseColor: 'emerald_ward', accentColor: '', shieldWidth: 0.44, shieldHeight: 0.56, crestTier: 'minimal_buckler', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Azure Aegis', values: { houseColor: 'azure_griffin', accentColor: '', shieldWidth: 0.66, shieldHeight: 0.82, crestTier: 'royal_aegis', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runic Night Ward', values: { houseColor: 'obsidian_knight', accentColor: '#00E5FF', shieldWidth: 0.56, shieldHeight: 0.70, crestTier: 'royal_aegis', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tournament Broadshield', values: { houseColor: 'azure_griffin', accentColor: '#FF9E2C', shieldWidth: 0.62, shieldHeight: 0.64, crestTier: 'heraldic_boss', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'knight_broad_helmet', 'medieval_banner_stand', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeTaperedTube, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, registerJoint,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const houseColor = pick(options.houseColor, ['royal_crimson', 'azure_griffin', 'emerald_ward', 'obsidian_knight'], 'royal_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldWidth = clamp(options.shieldWidth, 0.44, 0.66, 0.54);
    const shieldHeight = clamp(options.shieldHeight, 0.56, 0.82, 0.68);
    const crestTier = pick(options.crestTier, ['minimal_buckler', 'heraldic_boss', 'royal_aegis'], 'heraldic_boss');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ houseColor, accentColor, shieldWidth, shieldHeight, crestTier, nightMode, scale: S });

    const rarityMap = { minimal_buckler: 'rare', heraldic_boss: 'epic', royal_aegis: 'legendary' };
    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: rarityMap[crestTier] });

    const PALETTES = {
        royal_crimson: { field: '#B83242', subField: '#FFF6E5', steel: '#BCC8D4', brass: '#D4A24C', oak: '#8C5E36', leather: '#5A3A22', iron: '#3A414A', cloth: '#C93B4B', glow: '#FF9E2C' },
        azure_griffin: { field: '#2B5FB8', subField: '#EEF5FB', steel: '#C4D0DC', brass: '#DAB056', oak: '#7E5430', leather: '#4E3220', iron: '#363E48', cloth: '#2F6FD6', glow: '#38BDF8' },
        emerald_ward: { field: '#2E7D4E', subField: '#F5EEDB', steel: '#AEB9C4', brass: '#C89B48', oak: '#6E4726', leather: '#52341E', iron: '#353C44', cloth: '#3B8C5A', glow: '#4ADE80' },
        obsidian_knight: { field: '#2F3542', subField: '#D8E0EA', steel: '#8E99A8', brass: '#D4A24C', oak: '#5A3D28', leather: '#3A281E', iron: '#282E36', cloth: '#5A3E7A', glow: '#00E5FF' }
    };
    const pal = PALETTES[houseColor] || PALETTES.royal_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasBossGem = crestTier !== 'minimal_buckler';
    const isRoyal = crestTier === 'royal_aegis';

    const L = strictLayout({
        S,
        w: shieldWidth * S,
        h: shieldHeight * S,
        halfW: shieldWidth * 0.5 * S,
        topY: shieldHeight * 0.46 * S,
        botY: -shieldHeight * 0.54 * S,
        backZ: 0.056 * S,
        oakDepth: 0.032 * S,
        fieldDepth: 0.018 * S,
        rimDepth: 0.056 * S,
        frontZ: (0.056 + 0.032 + 0.014) * S,
        bossY: -0.02 * S,
        rBoss: (isRoyal ? 0.098 : hasBossGem ? 0.088 : 0.072) * S,
        rGem: (isRoyal ? 0.044 : 0.036) * S,
        rGrip: 0.019 * S,
        gripLen: 0.165 * S,
        rRivet: 0.011 * S
    });

    const matField = makeMat('mat_shield_field', 'primary_surface', { color: pal.field, roughness: 0.44, metalness: 0.08, aoMode: 'warm' });
    const matOak = makeMat('mat_shield_oak', 'wood_natural', { color: pal.oak, roughness: 0.76, metalness: 0.03, microKind: 'wood' });
    const matLeather = makeMat('mat_shield_leather', 'secondary_trim', { color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matSteel = makeMat('mat_shield_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_shield_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_shield_iron', 'metal_hardware', { color: pal.iron, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.80 });
    const matCloth = makeMat('mat_shield_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_shield_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.houseColor] || PALETTES.royal_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shield_field) matByName.mat_shield_field.color.set(p.field);
        if (matByName.mat_shield_oak) matByName.mat_shield_oak.color.set(p.oak);
        if (matByName.mat_shield_leather) matByName.mat_shield_leather.color.set(p.leather);
        if (matByName.mat_shield_steel) matByName.mat_shield_steel.color.set(p.steel);
        if (matByName.mat_shield_brass) matByName.mat_shield_brass.color.set(p.brass);
        if (matByName.mat_shield_cloth) matByName.mat_shield_cloth.color.set(p.cloth);
        if (matByName.mat_shield_gem) {
            matByName.mat_shield_gem.color.set(g);
            setDayEmissive(matByName.mat_shield_gem, g, 0.30);
            setNightEmissive(matByName.mat_shield_gem, g, 1.45);
        }
    });

    const heaterPts = (sXY) => {
        const hw = L.halfW * sXY;
        const ty = L.topY * sXY;
        const by = L.botY * sXY;
        const spanY = ty - by;
        return [
            [-hw * 0.94, ty],
            [0, ty + 0.022 * S * sXY],
            [hw * 0.94, ty],
            [hw, ty - spanY * 0.14],
            [hw * 0.95, ty - spanY * 0.38],
            [hw * 0.78, ty - spanY * 0.62],
            [hw * 0.46, ty - spanY * 0.83],
            [0, by],
            [-hw * 0.46, ty - spanY * 0.83],
            [-hw * 0.78, ty - spanY * 0.62],
            [-hw * 0.95, ty - spanY * 0.38],
            [-hw, ty - spanY * 0.14]
        ];
    };

    const oakGeo = makeBeveledExtrude(heaterPts(0.955), L.oakDepth, 0.008 * S, { axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2 });
    const oakCore = markNamedPart(makeMesh('shield_oak_core', oakGeo, matOak));
    oakCore.position.set(0, 0, L.backZ + L.oakDepth * 0.5);
    animGroup.add(oakCore);
    oakGeo.dispose();

    const fieldGeo = makeBeveledExtrude(heaterPts(0.87), L.fieldDepth, 0.005 * S, { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2 });
    const faceField = markNamedPart(makeMesh('shield_face_field', fieldGeo, matField));
    faceField.position.set(0, 0, L.backZ + L.oakDepth + L.fieldDepth * 0.5 - 0.004 * S);
    animGroup.add(faceField);
    fieldGeo.dispose();

    const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(heaterPts(1.0), L.rimDepth, 0.010 * S, {
        axis: 'z', cornerRadius: 0.026 * S, bevelSegments: 2, holes: [heaterPts(0.845)]
    }), 0.15);
    const outerRim = markNamedPart(makeMesh('shield_outer_rim', rimGeo, matSteel));
    outerRim.position.set(0, 0, L.backZ + L.rimDepth * 0.5 + 0.002 * S);
    animGroup.add(outerRim);
    rimGeo.dispose();

    const browGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.halfW * 0.42, 0.028 * S], [0, 0.058 * S], [L.halfW * 0.42, 0.028 * S],
        [L.halfW * 0.34, -0.024 * S], [0, -0.012 * S], [-L.halfW * 0.34, -0.024 * S]
    ], L.rimDepth + 0.014 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const topBrow = markNamedPart(makeMesh('shield_top_brow', browGeo, matBrass));
    topBrow.position.set(0, L.topY + 0.014 * S, L.backZ + L.rimDepth * 0.5 + 0.005 * S);
    animGroup.add(topBrow);
    browGeo.dispose();

    const chapeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.088 * S, 0.085 * S], [0, 0.042 * S], [0.088 * S, 0.085 * S],
        [0.056 * S, -0.016 * S], [0, -0.064 * S], [-0.056 * S, -0.016 * S]
    ], L.rimDepth + 0.016 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const bottomChape = markNamedPart(makeMesh('shield_bottom_chape', chapeGeo, matBrass));
    bottomChape.position.set(0, L.botY + 0.026 * S, L.backZ + L.rimDepth * 0.5 + 0.006 * S);
    animGroup.add(bottomChape);
    chapeGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, L.rimDepth + 0.014 * S, 0.012 * S, 2, 2.5), 0.14);
    for (const sx of [-1, 1]) {
        const clasp = makeMesh(`shield_corner_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matBrass);
        clasp.position.set(sx * (L.halfW * 0.90), L.topY - 0.024 * S, L.backZ + L.rimDepth * 0.5 + 0.004 * S);
        clasp.rotation.z = sx * -0.18;
        animGroup.add(clasp);
    }
    claspGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rimRivetCoords = [
        [-0.93, 0.28], [0.93, 0.28], [-0.90, 0.06], [0.90, 0.06],
        [-0.78, -0.16], [0.78, -0.16], [-0.56, -0.34], [0.56, -0.34],
        [-0.28, -0.46], [0.28, -0.46], [-0.56, 0.42], [0.56, 0.42]
    ];
    for (const [idx, [rx, ry]] of rimRivetCoords.entries()) {
        const riv = makeMesh(`shield_rim_rivet_${idx}`, rivetGeo, matBrass);
        riv.position.set(rx * L.halfW, ry * L.h, L.backZ + L.rimDepth + 0.002 * S);
        riv.scale.set(1, 1, 0.62);
        animGroup.add(riv);
    }

    const chiefDecalMat = makeCanvasDecal('mat_shield_heraldry', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.subField;
        ctx2d.fillRect(16, 16, w - 32, h - 32);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.field, primaryColor: pal.brass, accentColor: glowHex, transparentBg: true
        });
        ctx2d.fillStyle = pal.brass;
        for (const cx of [w * 0.22, w * 0.5, w * 0.78]) {
            ctx2d.beginPath();
            ctx2d.moveTo(cx, h * 0.22);
            ctx2d.lineTo(cx + 26, h * 0.50);
            ctx2d.lineTo(cx, h * 0.78);
            ctx2d.lineTo(cx - 26, h * 0.50);
            ctx2d.closePath();
            ctx2d.fill();
        }
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.22, transparent: true });
    mountSurfaceDecal('shield_chief_heraldry', faceField, chiefDecalMat, [L.w * 0.56, L.h * 0.16], {
        face: '+z', offsetUV: [0, L.h * 0.23], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    if (hasBossGem) {
        const chevGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-L.halfW * 0.62, 0.025 * S], [0, -0.095 * S], [L.halfW * 0.62, 0.025 * S],
            [L.halfW * 0.56, 0.068 * S], [0, -0.045 * S], [-L.halfW * 0.56, 0.068 * S]
        ], 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
        const chevronBar = markNamedPart(makeMesh('shield_heraldic_chevron', chevGeo, matBrass));
        chevronBar.position.set(0, L.bossY - 0.13 * S, L.frontZ + 0.006 * S);
        animGroup.add(chevronBar);
        chevGeo.dispose();

        const starPts = [];
        for (let i = 0; i < 16; i++) {
            const ang = (i / 16) * Math.PI * 2;
            const rad = i % 2 === 0 ? L.rBoss * 1.48 : L.rBoss * 0.96;
            starPts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
        }
        const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.016 * S, 0.005 * S, {
            axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
        }), 0.15);
        const flange = markNamedPart(makeMesh('shield_boss_sunburst', flangeGeo, matBrass));
        flange.position.set(0, L.bossY, L.frontZ + 0.008 * S);
        animGroup.add(flange);
        flangeGeo.dispose();
    }

    const bossProfile = [
        [0, 0], [L.rBoss * 1.05, 0], [L.rBoss * 1.02, 0.014 * S],
        [L.rBoss * 0.84, 0.024 * S], [L.rBoss * 0.56, 0.044 * S], [0, 0.056 * S]
    ];
    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile(bossProfile, 18), 0.14);
    const bossMesh = markNamedPart(makeMesh('shield_center_boss', bossGeo, hasBossGem ? matSteel : matBrass));
    bossMesh.rotation.x = Math.PI * 0.5;
    bossMesh.position.set(0, L.bossY, L.frontZ + (hasBossGem ? 0.012 : 0.002) * S);
    animGroup.add(bossMesh);
    bossGeo.dispose();

    if (hasBossGem) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bossY, L.frontZ + 0.068 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
        const gemMesh = makeMesh('shield_core_gem', gemGeo, matGem, false);
        gemMesh.scale.set(1.0, 1.18, 0.65);
        corePivot.add(gemMesh);
        gemGeo.dispose();
    }

    if (isRoyal) {
        const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.095 * S, 0], [-0.115 * S, 0.072 * S], [-0.048 * S, 0.042 * S],
            [0, 0.096 * S], [0.048 * S, 0.042 * S], [0.115 * S, 0.072 * S], [0.095 * S, 0]
        ], 0.032 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.16);
        const crownFinial = markNamedPart(makeMesh('shield_crown_finial', crownGeo, matBrass));
        crownFinial.position.set(0, L.topY + 0.042 * S, L.backZ + L.rimDepth * 0.5 + 0.006 * S);
        animGroup.add(crownFinial);
        crownGeo.dispose();

        const flareGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.045 * S], [0.078 * S, -0.012 * S], [0.095 * S, 0.056 * S], [0.025 * S, 0.048 * S], [-0.012 * S, 0.016 * S]
        ], 0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
        for (const sx of [-1, 1]) {
            const flare = makeMesh(`shield_wing_flare_${sx > 0 ? 'l' : 'r'}`, flareGeo, matSteel);
            flare.position.set(sx * (L.halfW * 0.96), L.topY - 0.015 * S, L.backZ + L.rimDepth * 0.5 + 0.002 * S);
            flare.scale.x = sx;
            animGroup.add(flare);
        }
        flareGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 6, 12);
        const bottomRing = makeMesh('shield_tassel_ring', ringGeo, matBrass);
        bottomRing.position.set(0, L.botY - 0.032 * S, L.backZ + L.rimDepth * 0.5);
        animGroup.add(bottomRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.botY - 0.038 * S, L.backZ + L.rimDepth * 0.5], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
        }));
        const tassel = makeSkinnedTube('shield_heraldic_tassel', [
            [0, 0, 0], [0.012 * S, -0.068 * S, -0.008 * S], [0.020 * S, -0.142 * S, -0.014 * S]
        ], [0.018 * S, 0.028 * S, 0.010 * S], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    const battenW = L.w * 0.68;
    const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(battenW, 0.036 * S, 0.018 * S, 0.005 * S, 2, 2.5));
    for (const [idx, by] of [L.h * 0.18, -L.h * 0.20].entries()) {
        const batten = markNamedPart(makeMesh(`shield_rear_batten_${idx}`, battenGeo, matIron));
        batten.position.set(0, by, L.backZ + 0.002 * S);
        animGroup.add(batten);
        for (const sx of [-1, 1]) {
            const briv = makeMesh(`rear_batten_rivet_${idx}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matSteel);
            briv.position.set(sx * (battenW * 0.40), by, L.backZ - 0.006 * S);
            briv.scale.set(0.85, 0.85, 0.6);
            animGroup.add(briv);
        }
    }
    battenGeo.dispose();

    const padW = L.w * 0.34;
    const padH = L.h * 0.34;
    const padGeo = makeRoundedBox(padW, padH, 0.024 * S, 0.010 * S, 2, 2.4);
    const armPad = markNamedPart(makeMesh('shield_rear_arm_pad', padGeo, matLeather));
    armPad.position.set(-0.045 * S, 0, L.backZ - 0.004 * S);
    animGroup.add(armPad);
    padGeo.dispose();

    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const stud = makeMesh(`arm_pad_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
            stud.position.set(-0.045 * S + sx * (padW * 0.36), sy * (padH * 0.36), L.backZ - 0.016 * S);
            stud.scale.set(0.72, 0.72, 0.55);
            animGroup.add(stud);
        }
    }
    rivetGeo.dispose();

    const gripProfile = [
        [0, -L.gripLen * 0.5], [L.rGrip * 1.15, -L.gripLen * 0.5],
        [L.rGrip * 0.92, -L.gripLen * 0.32], [L.rGrip * 1.06, 0],
        [L.rGrip * 0.92, L.gripLen * 0.32], [L.rGrip * 1.15, L.gripLen * 0.5], [0, L.gripLen * 0.5]
    ];
    const gripCoreGeo = makeLatheProfile(gripProfile, 12);
    const gripBar = markNamedPart(makeMesh('shield_grip_bar', gripCoreGeo, matOak));
    gripBar.position.set(0, 0, 0);
    animGroup.add(gripBar);
    gripCoreGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(L.rGrip * 1.04, -L.gripLen * 0.38, L.gripLen * 0.38, {
        turns: 4.5, thickness: 0.005 * S, width: 0.016 * S, profile: 'strap'
    });
    const gripWrap = makeMesh('shield_grip_wrap', wrapGeo, matLeather);
    animGroup.add(gripWrap);
    wrapGeo.dispose();

    const brkGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.012 * S, -0.014 * S], [L.backZ + 0.018 * S, -0.018 * S],
        [L.backZ + 0.018 * S, 0.018 * S], [-0.012 * S, 0.014 * S]
    ], 0.028 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }));
    for (const sy of [-1, 1]) {
        const brk = makeMesh(`shield_grip_bracket_${sy > 0 ? 'top' : 'bot'}`, brkGeo, matIron);
        brk.position.set(0, sy * (L.gripLen * 0.46), 0);
        animGroup.add(brk);
    }
    brkGeo.dispose();

    const forearmStrapGeo = makeTaperedTube([
        [-0.125 * S, 0.088 * S, L.backZ + 0.012 * S],
        [-0.135 * S, 0.064 * S, -0.022 * S],
        [-0.138 * S, 0, -0.036 * S],
        [-0.135 * S, -0.064 * S, -0.022 * S],
        [-0.125 * S, -0.088 * S, L.backZ + 0.012 * S]
    ], 0.016 * S, 14, 8, { profile: 'strap', aspect: 0.32, normalHint: [0, 0, -1] });
    const forearmStrap = markNamedPart(makeMesh('shield_forearm_strap', forearmStrapGeo, matLeather));
    animGroup.add(forearmStrap);
    forearmStrapGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.032 * S, 0.014 * S, 0.004 * S, 2, 2.4));
    const forearmBuckle = makeMesh('shield_forearm_buckle', buckleGeo, matBrass);
    forearmBuckle.position.set(-0.138 * S, 0, -0.038 * S);
    animGroup.add(forearmBuckle);
    buckleGeo.dispose();

    const guigeGeo = makeTaperedTube([
        [L.halfW * 0.56, L.topY - 0.10 * S, L.backZ + 0.010 * S],
        [L.halfW * 0.24, 0.04 * S, L.backZ - 0.018 * S],
        [-L.halfW * 0.08, -0.12 * S, L.backZ - 0.016 * S],
        [-L.halfW * 0.36, L.botY + 0.16 * S, L.backZ + 0.010 * S]
    ], 0.013 * S, 14, 6, { profile: 'strap', aspect: 0.28, normalHint: [0, 0, -1] });
    const guigeStrap = markNamedPart(makeMesh('shield_guige_strap', guigeGeo, matLeather));
    animGroup.add(guigeStrap);
    guigeGeo.dispose();

    const dRingGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 6, 10);
    for (const [idx, pos] of [
        [L.halfW * 0.56, L.topY - 0.10 * S, L.backZ - 0.002 * S],
        [-L.halfW * 0.36, L.botY + 0.16 * S, L.backZ - 0.002 * S]
    ].entries()) {
        const dRing = makeMesh(`shield_guige_ring_${idx}`, dRingGeo, matBrass);
        dRing.position.set(pos[0], pos[1], pos[2]);
        dRing.rotation.y = Math.PI * 0.5;
        animGroup.add(dRing);
    }
    dRingGeo.dispose();

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, L.bossY, L.frontZ + 0.072 * S], [0, 0, 0], { accepts: ['vfx_impact', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_shield_body', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}