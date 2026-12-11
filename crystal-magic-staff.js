// Asset: crystal_magic_staff | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (arcane_staff / mage_chibi) | Rig: handheld_showcase
// Pivot: grip-center [0, 0, 0] | Tip: +Y | Front: +Z

export const meta = {
    id: 'crystal_magic_staff',
    name: 'Crystal Magic Staff',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core', 'arcane_focus'],
    sceneTags: ['weapon', 'staff', 'magic', 'crystal', 'mage', 'arcane', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        staffLength: { type: 'number', group: 'proportion', default: 1.72, min: 1.48, max: 1.96, step: 0.08 },
        crownWidth: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.46, step: 0.04 },
        crownStyle: { type: 'select', group: 'structure', default: 'astrolabe', options: ['astrolabe', 'crescent', 'spire'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Astral Archmage Staff',
            values: { rarity: 'legendary', accentColor: '', staffLength: 1.72, crownWidth: 0.36, crownStyle: 'astrolabe', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Apprentice Crystal Wand-Staff',
            values: { rarity: 'rare', accentColor: '', staffLength: 1.48, crownWidth: 0.28, crownStyle: 'spire', nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Celestial Scepter',
            values: { rarity: 'legendary', accentColor: '', staffLength: 1.96, crownWidth: 0.44, crownStyle: 'astrolabe', nightMode: false, scale: 1.12 }
        },
        night_or_state: {
            label: 'Midnight Arcane Conduit',
            values: { rarity: 'epic', accentColor: '#00E5FF', staffLength: 1.76, crownWidth: 0.38, crownStyle: 'astrolabe', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Lunar Crescent Staff',
            values: { rarity: 'epic', accentColor: '#FF3B6B', staffLength: 1.64, crownWidth: 0.40, crownStyle: 'crescent', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['arcane_spellbook_tome', 'starlight_wizard_hat', 'mana_crystal_potion', 'mage_lantern_relic'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, wrapRibbonOnSurface,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeFaceted, makeSkinnedTube,
        makeVolumetricShellPair, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const staffLength = clamp(options.staffLength, 1.48, 1.96, 1.72);
    const crownWidth = clamp(options.crownWidth, 0.28, 0.46, 0.36);
    const crownStyle = pick(options.crownStyle, ['astrolabe', 'crescent', 'spire'], 'astrolabe');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, staffLength, crownWidth, crownStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { wood: '#6E4726', leather: '#4B3222', iron: '#3A4350', brass: '#98A8B8', cloth: '#2F6FD6', crystal: '#00E5FF', aura: '#8FD3F4' },
        epic: { wood: '#4D334C', leather: '#382538', iron: '#323644', brass: '#C79B6E', cloth: '#8B46C8', crystal: '#FF3B6B', aura: '#E09CFF' },
        legendary: { wood: '#6A4428', leather: '#5A3A22', iron: '#343B46', brass: '#D4A24C', cloth: '#C93B4B', crystal: '#00E5FF', aura: '#7CE8FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const totalLen = staffLength * S;
    const collarY = totalLen * 0.27;
    const buttY = -totalLen * 0.41;
    const tipY = totalLen * 0.59;
    const crownH = tipY - collarY;

    const L = strictLayout({
        S,
        totalLen,
        buttY,
        collarY,
        tipY,
        crownH,
        crownW: crownWidth * S,
        crownThickX: 0.056 * S,
        coreCenterY: collarY + crownH * 0.52,
        rShaft: 0.022 * S,
        rGrip: 0.026 * S,
        rCollar: 0.054 * S,
        rCore: 0.072 * S,
        rRing1: crownWidth * S * 0.44,
        rRing2: crownWidth * S * 0.34,
        offhandY: -0.26 * S
    });

    const matWood = makeMat('mat_staff_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matLeather = makeMat('mat_staff_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matIron = makeMat('mat_staff_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
    });
    const matBrass = makeMat('mat_staff_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCloth = makeMat('mat_staff_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCrystal = makeMat('mat_staff_crystal', 'emissive_core', {
        color: crystalHex, roughness: 0.08, metalness: 0.14,
        emissive: crystalHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.42,
        nightEmissive: crystalHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matAura = makeMat('mat_staff_aura', 'glass_clear', {
        color: crystalHex, roughness: 0.10, metalness: 0.06,
        transparent: true, opacity: nightMode ? 0.34 : 0.22, depthWrite: false, side: THREE.FrontSide,
        emissive: crystalHex, emissiveIntensity: nightMode ? 0.65 : 0.15,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.15,
        nightEmissive: crystalHex, nightEmissiveIntensity: 0.65,
        nightUseAccent: true
    });

    registerMaterialEffect(matCrystal, { pulseHz: 1.4, pulseAmpRange: [0.85, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const cHex = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_staff_wood) matByName.mat_staff_wood.color.set(p.wood);
        if (matByName.mat_staff_leather) matByName.mat_staff_leather.color.set(p.leather);
        if (matByName.mat_staff_iron) matByName.mat_staff_iron.color.set(p.iron);
        if (matByName.mat_staff_brass) matByName.mat_staff_brass.color.set(p.brass);
        if (matByName.mat_staff_cloth) matByName.mat_staff_cloth.color.set(p.cloth);
        if (matByName.mat_staff_crystal) {
            matByName.mat_staff_crystal.color.set(cHex);
            setDayEmissive(matByName.mat_staff_crystal, cHex, 0.42);
            setNightEmissive(matByName.mat_staff_crystal, cHex, 1.65);
        }
        if (matByName.mat_staff_aura) {
            matByName.mat_staff_aura.color.set(cHex);
            setDayEmissive(matByName.mat_staff_aura, cHex, 0.15);
            setNightEmissive(matByName.mat_staff_aura, cHex, 0.65);
        }
    });

    // 1. Primary Sculpted Hardwood Shaft (watertight lathe with organic waist & shoulder swell)
    const shaftGeo = makeLatheProfile([
        [0, L.buttY + 0.08 * S],
        [L.rShaft * 0.88, L.buttY + 0.09 * S],
        [L.rShaft * 0.96, L.offhandY - 0.12 * S],
        [L.rShaft * 1.04, L.offhandY],
        [L.rShaft * 0.94, -0.14 * S],
        [L.rGrip * 0.96, 0],
        [L.rShaft * 0.98, 0.16 * S],
        [L.rShaft * 1.18, L.collarY - 0.08 * S],
        [L.rShaft * 1.48, L.collarY + 0.02 * S],
        [0, L.collarY + 0.03 * S]
    ], 16);
    const shaftMesh = markNamedPart(makeMesh('staff_wood_shaft', shaftGeo, matWood));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // 2. Sculpted Brass Counterweight Butt Ferrule & Balance Crystal
    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.buttY - 0.04 * S],
        [0.016 * S, L.buttY - 0.01 * S],
        [0.036 * S, L.buttY + 0.04 * S],
        [0.042 * S, L.buttY + 0.08 * S],
        [0.029 * S, L.buttY + 0.11 * S],
        [0.034 * S, L.buttY + 0.14 * S],
        [L.rShaft * 1.06, L.buttY + 0.16 * S],
        [0, L.buttY + 0.16 * S]
    ], 14), 0.12);
    const ferruleMesh = markNamedPart(makeMesh('staff_butt_ferrule', ferruleGeo, matBrass));
    animGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const buttGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    const buttGem = makeMesh('staff_butt_crystal', buttGemGeo, matCrystal, false);
    buttGem.scale.set(0.85, 1.35, 0.85);
    buttGem.position.set(0, L.buttY - 0.032 * S, 0);
    animGroup.add(buttGem);
    buttGemGeo.dispose();

    // 3. Ergonomic Spiral Leather Wraps (Primary Grip at y=0 & Offhand Grip at L.offhandY)
    const mainWrapGeo = wrapRibbonOnSurface(() => L.rGrip, -0.11 * S, 0.11 * S, {
        turns: 5.5, samples: 44, thickness: 0.0055 * S, width: 0.024 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('staff_grip_wrap_main', mainWrapGeo, matLeather)));
    mainWrapGeo.dispose();

    const offWrapGeo = wrapRibbonOnSurface(() => L.rShaft * 1.05, L.offhandY - 0.085 * S, L.offhandY + 0.085 * S, {
        turns: 4.0, samples: 36, thickness: 0.005 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('staff_grip_wrap_offhand', offWrapGeo, matLeather)));
    offWrapGeo.dispose();

    // Sculpted Brass Grip Collars & Shaft Bands
    const bandOffsets = [
        { name: 'grip_collar_top', y: 0.125 * S, r: 0.036 * S, h: 0.032 * S, mat: matBrass },
        { name: 'grip_collar_bot', y: -0.125 * S, r: 0.035 * S, h: 0.030 * S, mat: matBrass },
        { name: 'offhand_collar_top', y: L.offhandY + 0.095 * S, r: 0.032 * S, h: 0.024 * S, mat: matIron },
        { name: 'offhand_collar_bot', y: L.offhandY - 0.095 * S, r: 0.032 * S, h: 0.024 * S, mat: matIron },
        { name: 'mid_shaft_band', y: L.collarY * 0.56, r: 0.034 * S, h: 0.038 * S, mat: matIron }
    ];
    for (const b of bandOffsets) {
        const bGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -b.h * 0.5], [b.r * 0.82, -b.h * 0.5], [b.r, -b.h * 0.18],
            [b.r, b.h * 0.18], [b.r * 0.82, b.h * 0.5], [0, b.h * 0.5]
        ], 14), 0.10);
        const bm = makeMesh(b.name, bGeo, b.mat);
        bm.position.set(0, b.y, 0);
        animGroup.add(bm);
        bGeo.dispose();
    }

    // 4. Oversized Sculpted Crown Neck Collar & Medallion Housing
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.055 * S], [L.rShaft * 1.15, -0.055 * S], [L.rCollar * 0.86, -0.025 * S],
        [L.rCollar * 1.18, 0.008 * S], [L.rCollar * 1.05, 0.042 * S],
        [L.rCollar * 1.32, 0.068 * S], [L.rCollar * 0.92, 0.092 * S], [0, 0.092 * S]
    ], 16), 0.14);
    const collarMesh = markNamedPart(makeMesh('staff_crown_collar', collarGeo, matBrass));
    collarMesh.position.set(0, L.collarY, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const medHostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.096 * S, 0.088 * S, 0.016 * S, 2, 2.4));
    const medHost = markNamedPart(makeMesh('staff_medallion_housing', medHostGeo, matIron));
    medHost.position.set(0, L.collarY + 0.048 * S, 0);
    animGroup.add(medHost);
    medHostGeo.dispose();

    // 256px Arcane Sigil Decal mounted on front (+Z) and back (-Z) of medallion housing
    const sigilMat = makeCanvasDecal('mat_staff_sigil', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.iron;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = crystalHex;
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3 - Math.PI / 2;
            const r = i % 2 === 0 ? w * 0.30 : w * 0.15;
            const px = cx + Math.cos(a) * r;
            const py = cy + Math.sin(a) * r;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = crystalHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.09, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.32,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.25,
        nightEmissive: crystalHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });
    mountSurfaceDecal('staff_sigil_front', medHost, sigilMat, [0.068 * S, 0.068 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('staff_sigil_back', medHost, sigilMat, [0.068 * S, 0.068 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Chunky Domed Brass Rivets on Collar Housing
    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const riv = makeMesh(`collar_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * 0.045 * S, L.collarY + 0.048 * S + sy * 0.024 * S, 0);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 5. Sculpted Crown Cradle Prongs (Bold Oversized Silhouette + Generous Negative Space)
    const hw = L.crownW * 0.5;
    const cradleBaseY = L.collarY + 0.075 * S;
    const prongPts = [
        [0.025 * S, -0.02 * S],
        [hw * 0.72, 0.04 * S],
        [hw * 1.04, L.crownH * 0.36],
        [hw * 0.88, L.crownH * 0.68],
        [hw * 0.42, L.crownH * 0.86],
        [hw * 0.32, L.crownH * 0.76],
        [hw * 0.66, L.crownH * 0.58],
        [hw * 0.78, L.crownH * 0.34],
        [hw * 0.48, 0.09 * S],
        [0.015 * S, 0.045 * S]
    ];

    if (crownStyle === 'crescent') {
        // Asymmetric Sweeping Lunar Crescent + Counter-Spur
        const crescentGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.01 * S, -0.02 * S],
            [hw * 0.86, 0.05 * S],
            [hw * 1.15, L.crownH * 0.38],
            [hw * 0.96, L.crownH * 0.78],
            [hw * 0.24, L.crownH * 0.98],
            [-hw * 0.35, L.crownH * 0.92],
            [hw * 0.16, L.crownH * 0.82],
            [hw * 0.68, L.crownH * 0.64],
            [hw * 0.80, L.crownH * 0.36],
            [hw * 0.52, 0.10 * S],
            [-hw * 0.22, 0.06 * S],
            [-hw * 0.58, L.crownH * 0.26],
            [-hw * 0.74, L.crownH * 0.18],
            [-hw * 0.38, -0.01 * S]
        ], L.crownThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.16);
        const crescentMesh = markNamedPart(makeMesh('staff_crown_crescent', crescentGeo, matBrass));
        crescentMesh.position.set(0, cradleBaseY, 0);
        animGroup.add(crescentMesh);
        crescentGeo.dispose();

        const innerCrescentGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.01 * S, 0.01 * S], [hw * 0.62, 0.08 * S], [hw * 0.88, L.crownH * 0.38],
            [hw * 0.70, L.crownH * 0.68], [hw * 0.56, L.crownH * 0.62],
            [hw * 0.70, L.crownH * 0.38], [hw * 0.44, 0.13 * S], [0.01 * S, 0.06 * S]
        ], L.crownThickX * 0.64, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.12);
        const innerCrescent = makeMesh('staff_crown_crescent_trim', innerCrescentGeo, matIron);
        innerCrescent.position.set(0, cradleBaseY, 0);
        animGroup.add(innerCrescent);
        innerCrescentGeo.dispose();
    } else {
        // Symmetric Twin Swept Brass Prongs with Dark-Iron Inner Spine
        for (const sz of [1, -1]) {
            const pGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(prongPts, L.crownThickX, 0.011 * S, {
                axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
            }), 0.15);
            const prong = markNamedPart(makeMesh(`staff_crown_prong_${sz > 0 ? 'f' : 'b'}`, pGeo, matBrass));
            prong.position.set(0, cradleBaseY, 0);
            if (sz < 0) prong.rotation.y = Math.PI;
            animGroup.add(prong);
            pGeo.dispose();

            const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownThickX * 0.74, 0.044 * S, 0.044 * S, 0.012 * S, 2, 2.5));
            const tipCap = makeMesh(`crown_prong_cap_${sz > 0 ? 'f' : 'b'}`, tipCapGeo, matIron);
            tipCap.position.set(0, cradleBaseY + L.crownH * 0.80, sz * (hw * 0.38));
            animGroup.add(tipCap);
            tipCapGeo.dispose();
        }
    }

    // Asymmetric Arcane Side-Fin Accent (ensures hero asymmetry in all crownStyles)
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.095 * S, 0.06 * S], [0.115 * S, 0.14 * S], [0.055 * S, 0.12 * S], [0, 0.045 * S]
    ], 0.024 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const sideFin = markNamedPart(makeMesh('staff_asymmetric_fin', finGeo, matBrass));
    sideFin.position.set(0, L.collarY + 0.02 * S, 0.032 * S);
    sideFin.rotation.y = 0.55;
    animGroup.add(sideFin);
    finGeo.dispose();

    // 6. Floating Arcane Energy Core (`core_pivot`, role: 'energy_core') + Volumetric Halo Pair
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.9 }
    }));

    const heroCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.16);
    heroCrystalGeo.scale(0.82, 1.72, 0.82);
    const coreShellPair = makeVolumetricShellPair('staff_hero_crystal', heroCrystalGeo, matCrystal, matAura, {
        coreScale: 0.80, gltfSafeOpaqueCore: true
    });
    coreShellPair.coreMesh.userData.allowFloat = true;
    coreShellPair.haloMesh.userData.allowFloat = true;
    corePivot.add(markNamedPart(coreShellPair.group));
    heroCrystalGeo.dispose();

    // Faceted Secondary Crystal Cluster Shards Orbiting Hero Core
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.34, 0)), 0.14);
    shardGeo.scale(0.75, 1.85, 0.75);
    const shardSpecs = [
        { pos: [0.052 * S, -0.042 * S, 0.038 * S], rot: [0.28, 0.3, -0.34] },
        { pos: [-0.048 * S, 0.046 * S, -0.040 * S], rot: [-0.26, -0.4, 0.32] },
        { pos: [0.020 * S, 0.088 * S, -0.046 * S], rot: [-0.35, 0.2, -0.18] }
    ];
    shardSpecs.forEach((sp, idx) => {
        const sh = makeMesh(`staff_crystal_shard_${idx + 1}`, shardGeo, matCrystal, false);
        sh.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
        sh.rotation.set(sp.rot[0], sp.rot[1], sp.rot[2]);
        sh.userData.allowFloat = true;
        corePivot.add(sh);
    });
    shardGeo.dispose();

    // 7. Structure-Driven Crown Attachments (`astrolabe` rings | `spire` crystal satellites | `crescent` crown star)
    if (crownStyle === 'astrolabe') {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Tilt = makeOffsetGroup(ring1Pivot, 'ring_1_tilt_offset', { rot: [0.36, 0, -0.22] });
        const ring1Geo = new THREE.TorusGeometry(L.rRing1, 0.011 * S, 8, 28);
        const ring1Mesh = makeMesh('staff_astrolabe_ring_outer', ring1Geo, matBrass);
        ring1Mesh.userData.allowFloat = true;
        ring1Tilt.add(ring1Mesh);
        ring1Geo.dispose();

        const beadGeo = new THREE.OctahedronGeometry(0.016 * S, 0);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5;
            const bead = makeMesh(`astrolabe_node_${i + 1}`, beadGeo, i % 2 === 0 ? matCrystal : matIron, false);
            bead.position.set(Math.cos(ang) * L.rRing1, Math.sin(ang) * L.rRing1, 0);
            bead.userData.allowFloat = true;
            ring1Tilt.add(bead);
        }
        beadGeo.dispose();

        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.coreCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -20, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Tilt = makeOffsetGroup(ring2Pivot, 'ring_2_tilt_offset', { rot: [-0.48, 0.35, 0.38] });
        const ring2Geo = new THREE.TorusGeometry(L.rRing2, 0.0085 * S, 8, 24);
        const ring2Mesh = makeMesh('staff_astrolabe_ring_inner', ring2Geo, matIron);
        ring2Mesh.userData.allowFloat = true;
        ring2Tilt.add(ring2Mesh);
        ring2Geo.dispose();
    } else if (crownStyle === 'spire') {
        const satGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)), 0.14);
        satGeo.scale(0.75, 1.9, 0.75);
        for (const [idx, sz] of [1, -1].entries()) {
            const orbPivot = markNamedPart(mountPivotAtLocal(`orb_${idx + 1}_pivot`, animGroup, [0, L.coreCenterY + 0.04 * S, sz * (hw * 0.72)], {
                role: 'energy_core', order: 'XYZ', axes: ['y'],
                idleMotion: { spinRpm: sz * 22, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 1.1 }
            }));
            const sat = makeMesh(`staff_spire_crystal_${idx + 1}`, satGeo, matCrystal, false);
            sat.userData.allowFloat = true;
            orbPivot.add(sat);
        }
        satGeo.dispose();

        const crownSpireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.026 * S, 0.015 * S], [0.016 * S, 0.075 * S], [0, 0.115 * S]
        ], 10), 0.14);
        const crownSpire = makeMesh('staff_spire_finial', crownSpireGeo, matBrass);
        crownSpire.position.set(0, L.tipY - 0.12 * S, 0);
        crownSpire.userData.allowFloat = true;
        corePivot.add(crownSpire);
        crownSpireGeo.dispose();
    } else {
        const starGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)), 0.15);
        const star = makeMesh('staff_crescent_star', starGeo, matCrystal, false);
        star.position.set(0, L.crownH * 0.34, -hw * 0.42);
        star.userData.allowFloat = true;
        corePivot.add(star);
        starGeo.dispose();
    }

    // 8. Skinned Arcane Ribbon Tassel (`tassel_pivot -> tassel_1..3_bone`, <= 0.16 m)
    const ringAnchorPos = [0, L.collarY - 0.032 * S, 0.048 * S];
    const loopGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 6, 12);
    const tasselLoop = makeMesh('staff_tassel_ring', loopGeo, matBrass);
    tasselLoop.position.set(ringAnchorPos[0], ringAnchorPos[1], ringAnchorPos[2]);
    tasselLoop.rotation.y = Math.PI * 0.5;
    animGroup.add(tasselLoop);
    loopGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [ringAnchorPos[0], ringAnchorPos[1] - 0.008 * S, ringAnchorPos[2] + 0.006 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-42, 42], z: [-42, 42] }
    }));
    const tassel = makeSkinnedTube('staff_arcane_ribbon', [
        [0, 0, 0],
        [0.010 * S, -0.068 * S, 0.014 * S],
        [0.016 * S, -0.142 * S, 0.022 * S]
    ], [0.015 * S, 0.026 * S, 0.009 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 9. Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY + 0.04 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_staff_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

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