// Asset: obsidian_round_shield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi volcanic obsidian round shield with forged rim, magma core, and full rear arm harness.
export const meta = {
    id: 'obsidian_round_shield',
    name: 'Obsidian Round Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'energy_core', 'defensive_bash'],
    sceneTags: ['shield', 'round_shield', 'obsidian', 'volcanic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldRadius: { type: 'number', group: 'proportion', default: 0.38, min: 0.28, max: 0.48, step: 0.04 },
        hasRimSpikes: { type: 'boolean', group: 'structure', default: true },
        hasCharmTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Volcanic Aegis', values: { rarity: 'epic', accentColor: '', shieldRadius: 0.38, hasRimSpikes: true, hasCharmTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Obsidian Buckler', values: { rarity: 'rare', accentColor: '', shieldRadius: 0.28, hasRimSpikes: false, hasCharmTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Caldera Bulwark', values: { rarity: 'legendary', accentColor: '', shieldRadius: 0.48, hasRimSpikes: true, hasCharmTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Molten Nightguard', values: { rarity: 'epic', accentColor: '#FF5A1F', shieldRadius: 0.40, hasRimSpikes: true, hasCharmTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Voidstone Ward', values: { rarity: 'legendary', accentColor: '#A371F7', shieldRadius: 0.36, hasRimSpikes: false, hasCharmTassel: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['obsidian_war_axe', 'magma_rune_sword', 'volcanic_knight_helm', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeTaperedTube, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldRadius = clamp(options.shieldRadius, 0.28, 0.48, 0.38);
    const hasRimSpikes = options.hasRimSpikes !== undefined ? Boolean(options.hasRimSpikes) : true;
    const hasCharmTassel = options.hasCharmTassel !== undefined ? Boolean(options.hasCharmTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shieldRadius, hasRimSpikes, hasCharmTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { obsidian: '#252934', iron: '#3C434F', trim: '#8A96A8', leather: '#523828', cloth: '#3A5878', glow: '#38BDF8' },
        epic: { obsidian: '#1D1E28', iron: '#343844', trim: '#B87A42', leather: '#4E3122', cloth: '#9E323A', glow: '#FF6B2B' },
        legendary: { obsidian: '#181622', iron: '#2D2B38', trim: '#D4A24C', leather: '#5A3A22', cloth: '#B82E42', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rShield: shieldRadius * S,
        discDepth: 0.050 * S,
        discZ: 0.104 * S,
        backDepth: 0.026 * S,
        backZ: 0.070 * S,
        rimOuterR: shieldRadius * 1.055 * S,
        rimInnerR: shieldRadius * 0.865 * S,
        rimFrontZ: 0.144 * S,
        rimBackZ: 0.068 * S,
        rBoss: shieldRadius * 0.29 * S,
        bossFrontZ: 0.186 * S,
        rCore: shieldRadius * 0.115 * S,
        gripLen: 0.185 * S,
        rGrip: 0.021 * S,
        rRivet: 0.014 * S
    });

    const matObsidian = makeMat('mat_shd_obsidian', 'stone_mineral', {
        color: pal.obsidian, roughness: 0.28, metalness: 0.16,
        clearcoat: 0.42, clearcoatRoughness: 0.20, microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_shd_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.86
    });
    const matTrim = makeMat('mat_shd_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLeather = makeMat('mat_shd_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_shd_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_shd_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shd_obsidian) matByName.mat_shd_obsidian.color.set(p.obsidian);
        if (matByName.mat_shd_iron) matByName.mat_shd_iron.color.set(p.iron);
        if (matByName.mat_shd_trim) matByName.mat_shd_trim.color.set(p.trim);
        if (matByName.mat_shd_leather) matByName.mat_shd_leather.color.set(p.leather);
        if (matByName.mat_shd_cloth) matByName.mat_shd_cloth.color.set(p.cloth);
        if (matByName.mat_shd_core) {
            matByName.mat_shd_core.color.set(g);
            setDayEmissive(matByName.mat_shd_core, g, 0.38);
            setNightEmissive(matByName.mat_shd_core, g, 1.50);
        }
    });

    const makePolygonPts = (sides, radius, jitterAmp = 0) => {
        const pts = [];
        for (let i = 0; i < sides; i++) {
            const a = (i / sides) * Math.PI * 2;
            const r = radius * (1 + (i % 2 === 0 ? jitterAmp : -jitterAmp));
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        return pts;
    };

    // 1. Primary Sculpted Volcanic Obsidian Disc (+Z face)
    const obsidianGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makePolygonPts(16, L.rShield, 0.018),
        L.discDepth, 0.014 * S,
        { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2 }
    ), 0.16);
    const obsidianDisc = markNamedPart(makeMesh('shield_obsidian_disc', obsidianGeo, matObsidian));
    obsidianDisc.position.set(0, 0, L.discZ);
    animGroup.add(obsidianDisc);
    obsidianGeo.dispose();

    // 2. Stepped Dark Iron Backing Plate (-Z structural base)
    const backGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makePolygonPts(16, L.rShield * 0.89, 0),
        L.backDepth, 0.008 * S,
        { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }
    ), 0.12);
    const backPlate = markNamedPart(makeMesh('shield_iron_backing', backGeo, matIron));
    backPlate.position.set(0, 0, L.backZ);
    animGroup.add(backPlate);
    backGeo.dispose();

    // 3. Chunky Forged Outer Rim Collar (closed ring profile, +Y lathe -> +Z)
    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rimInnerR, L.rimBackZ],
        [L.rimOuterR * 0.96, L.rimBackZ],
        [L.rimOuterR, L.rimBackZ + 0.016 * S],
        [L.rimOuterR, L.rimFrontZ - 0.016 * S],
        [L.rimOuterR * 0.95, L.rimFrontZ],
        [L.rimInnerR + 0.012 * S, L.rimFrontZ],
        [L.rimInnerR, L.rimFrontZ - 0.014 * S],
        [L.rimInnerR, L.rimBackZ]
    ], 24, null, 38), 0.15);
    const rimMesh = markNamedPart(makeMesh('shield_outer_rim', rimGeo, matTrim));
    rimMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(rimMesh);
    rimGeo.dispose();

    // 4. Radial Forged Reinforcing Ribs + Rim Rivets
    const ribLen = (L.rimInnerR - L.rBoss) + 0.028 * S;
    const ribMidR = (L.rimInnerR + L.rBoss) * 0.5;
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(ribLen, 0.032 * S, 0.022 * S, 0.006 * S, 2, 2.5));
    const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    for (let i = 0; i < 4; i++) {
        const ang = i * (Math.PI * 0.5);
        const rib = makeMesh(`shield_radial_rib_${i + 1}`, ribGeo, matIron);
        rib.position.set(Math.cos(ang) * ribMidR, Math.sin(ang) * ribMidR, L.discZ + L.discDepth * 0.5 + 0.002 * S);
        rib.rotation.z = ang;
        animGroup.add(rib);

        const stud = makeMesh(`shield_rune_stud_${i + 1}`, studGeo, matCore, false);
        stud.position.set(Math.cos(ang) * ribMidR, Math.sin(ang) * ribMidR, L.discZ + L.discDepth * 0.5 + 0.016 * S);
        stud.rotation.z = ang;
        animGroup.add(stud);
    }
    ribGeo.dispose();
    studGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rRivetRing = (L.rimInnerR + L.rimOuterR) * 0.5;
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const riv = makeMesh(`shield_rim_rivet_${i + 1}`, rivetGeo, matIron);
        riv.position.set(Math.cos(a) * rRivetRing, Math.sin(a) * rRivetRing, L.rimFrontZ + 0.003 * S);
        riv.scale.set(1, 1, 0.65);
        animGroup.add(riv);
    }

    // 5. Hero Asymmetry: Forged Battle-Repair Rim Clamp (upper-right sector)
    const clampAng = 0.62;
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.056 * S, 0.092 * S, 0.010 * S, 2, 2.4));
    const repairClamp = markNamedPart(makeMesh('shield_repair_clamp', clampGeo, matIron));
    repairClamp.position.set(Math.cos(clampAng) * (L.rimOuterR - 0.018 * S), Math.sin(clampAng) * (L.rimOuterR - 0.018 * S), L.discZ + 0.004 * S);
    repairClamp.rotation.z = clampAng;
    animGroup.add(repairClamp);
    clampGeo.dispose();

    const clampPin = makeMesh('shield_repair_clamp_pin', rivetGeo, matTrim);
    clampPin.position.set(Math.cos(clampAng) * (L.rimOuterR - 0.014 * S), Math.sin(clampAng) * (L.rimOuterR - 0.014 * S), L.rimFrontZ + 0.010 * S);
    animGroup.add(clampPin);

    // 6. Optional Radial Obsidian Rim Spikes (Structure Knob 1)
    if (hasRimSpikes) {
        const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.022 * S, -0.024 * S], [0.056 * S, -0.010 * S], [0.082 * S, 0],
            [0.056 * S, 0.010 * S], [-0.022 * S, 0.024 * S]
        ], 0.032 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.18);
        const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.058 * S, 0.048 * S, 0.008 * S, 2, 2.4));
        for (let i = 0; i < 4; i++) {
            const ang = i * (Math.PI * 0.5) + Math.PI * 0.25;
            const sx = Math.cos(ang);
            const sy = Math.sin(ang);
            const spike = makeMesh(`shield_rim_spike_${i + 1}`, spikeGeo, matObsidian);
            spike.position.set(sx * (L.rimOuterR + 0.014 * S), sy * (L.rimOuterR + 0.014 * S), L.discZ + 0.004 * S);
            spike.rotation.z = ang;
            animGroup.add(spike);

            const collar = makeMesh(`shield_spike_collar_${i + 1}`, collarGeo, matTrim);
            collar.position.set(sx * (L.rimOuterR - 0.004 * S), sy * (L.rimOuterR - 0.004 * S), L.discZ + 0.004 * S);
            collar.rotation.z = ang;
            animGroup.add(collar);
        }
        spikeGeo.dispose();
        collarGeo.dispose();
    }

    // 7. 512px Circular Volcanic Rune Heraldry Decal (+Z flat obsidian face)
    const runeDecalMat = makeCanvasDecal('mat_shd_rune_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            const r0 = w * 0.35;
            const r1 = w * 0.42;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 7;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
            const rx = cx + Math.cos(a) * (w * 0.25);
            const ry = cy + Math.sin(a) * (w * 0.25);
            ctx2d.beginPath();
            ctx2d.moveTo(rx + Math.cos(a) * 18, ry + Math.sin(a) * 18);
            ctx2d.lineTo(rx - Math.sin(a) * 12, ry + Math.cos(a) * 12);
            ctx2d.lineTo(rx - Math.cos(a) * 18, ry - Math.sin(a) * 18);
            ctx2d.lineTo(rx + Math.sin(a) * 12, ry - Math.cos(a) * 12);
            ctx2d.closePath();
            ctx2d.stroke();
        }
    }, {
        width: 512, height: 512, roughness: 0.28, metalness: 0.25,
        transparent: true, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    const decalDiam = L.rimInnerR * 1.78;
    mountSurfaceDecal('shield_volcanic_runes', obsidianDisc, runeDecalMat, [decalDiam, decalDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 8. Central Sculpted Shield Boss + Claw Bezel + core_pivot Magma Crystal
    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.discZ + 0.012 * S],
        [L.rBoss * 1.15, L.discZ + 0.012 * S],
        [L.rBoss * 1.12, L.discZ + 0.036 * S],
        [L.rBoss * 0.92, L.discZ + 0.044 * S],
        [L.rBoss * 0.72, L.bossFrontZ - 0.014 * S],
        [L.rBoss * 0.44, L.bossFrontZ],
        [0, L.bossFrontZ - 0.008 * S]
    ], 16, null, 34), 0.16);
    const bossMesh = markNamedPart(makeMesh('shield_center_boss', bossGeo, matTrim));
    bossMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(bossMesh);
    bossGeo.dispose();

    const clawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.048 * S, 0.044 * S, 0.006 * S, 2, 2.4));
    for (let i = 0; i < 4; i++) {
        const a = i * (Math.PI * 0.5) + Math.PI * 0.25;
        const claw = makeMesh(`shield_boss_claw_${i + 1}`, clawGeo, matIron);
        claw.position.set(Math.cos(a) * (L.rBoss * 0.52), Math.sin(a) * (L.rBoss * 0.52), L.bossFrontZ + 0.008 * S);
        claw.rotation.z = a - Math.PI * 0.5;
        claw.rotation.x = -0.32;
        animGroup.add(claw);

        const bRiv = makeMesh(`shield_boss_rivet_${i + 1}`, rivetGeo, matIron);
        bRiv.position.set(Math.cos(a) * (L.rBoss * 0.98), Math.sin(a) * (L.rBoss * 0.98), L.discZ + 0.042 * S);
        bRiv.scale.set(0.85, 0.85, 0.6);
        animGroup.add(bRiv);
    }
    clawGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.bossFrontZ + 0.016 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.14);
    const coreGem = makeMesh('shield_magma_core', coreGemGeo, matCore, false);
    coreGem.scale.set(1.0, 1.0, 0.78);
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    // 9. Rear (-Z) Ergonomic Harness: Cross-Braces, Grip at [0,0,0], Forearm Cushion & Straps
    const braceHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rShield * 1.44, 0.042 * S, 0.016 * S, 0.005 * S, 2, 2.4));
    const braceH = markNamedPart(makeMesh('shield_rear_brace_h', braceHGeo, matIron));
    braceH.position.set(0, 0, L.backZ - L.backDepth * 0.5 - 0.004 * S);
    animGroup.add(braceH);
    braceHGeo.dispose();

    const braceVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.rShield * 1.44, 0.016 * S, 0.005 * S, 2, 2.4));
    const braceV = markNamedPart(makeMesh('shield_rear_brace_v', braceVGeo, matIron));
    braceV.position.set(0, 0, L.backZ - L.backDepth * 0.5 - 0.012 * S);
    animGroup.add(braceV);
    braceVGeo.dispose();

    const gripHalf = L.gripLen * 0.5;
    const gripCoreGeo = makeLatheProfile([
        [0, -gripHalf], [L.rGrip * 1.18, -gripHalf], [L.rGrip * 1.18, -gripHalf + 0.016 * S],
        [L.rGrip, -gripHalf + 0.026 * S], [L.rGrip * 1.08, 0],
        [L.rGrip, gripHalf - 0.026 * S], [L.rGrip * 1.18, gripHalf - 0.016 * S],
        [L.rGrip * 1.18, gripHalf], [0, gripHalf]
    ], 12);
    const gripBar = markNamedPart(makeMesh('shield_rear_grip', gripCoreGeo, matIron));
    gripBar.position.set(0, 0, 0);
    animGroup.add(gripBar);
    gripCoreGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(L.rGrip * 1.04, -gripHalf + 0.022 * S, gripHalf - 0.022 * S, {
        turns: 5, width: 0.020 * S, thickness: 0.006 * S, profile: 'strap'
    });
    const gripWrap = makeMesh('shield_grip_wrap', wrapGeo, matLeather);
    gripWrap.position.set(0, 0, 0);
    animGroup.add(gripWrap);
    wrapGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.088 * S, 0.006 * S, 2, 2.4));
    for (const sy of [-1, 1]) {
        const brk = makeMesh(`shield_grip_bracket_${sy > 0 ? 'top' : 'bot'}`, bracketGeo, matTrim);
        brk.position.set(0, sy * (gripHalf - 0.008 * S), 0.036 * S);
        animGroup.add(brk);
    }
    bracketGeo.dispose();

    // Forearm cushion pad & twin curved leather straps on -Z face (x = -0.115 * S side)
    const padX = -L.rShield * 0.34;
    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.165 * S, 0.028 * S, 0.012 * S, 2, 2.3));
    const armPad = markNamedPart(makeMesh('shield_forearm_pad', padGeo, matLeather));
    armPad.position.set(padX, 0, L.backZ - L.backDepth * 0.5 - 0.016 * S);
    animGroup.add(armPad);
    padGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.032 * S, 0.012 * S, 0.004 * S, 2, 2.4));
    for (const [idx, sy] of [-0.048 * S, 0.048 * S].entries()) {
        const strapGeo = makeTaperedTube([
            [padX - 0.058 * S, sy, L.backZ - 0.004 * S],
            [padX - 0.044 * S, sy, -0.018 * S],
            [padX, sy, -0.028 * S],
            [padX + 0.044 * S, sy, -0.018 * S],
            [padX + 0.058 * S, sy, L.backZ - 0.004 * S]
        ], 0.014 * S, 12, 6, { profile: 'strap', aspect: 0.32, normalHint: [0, 0, -1] });
        animGroup.add(makeMesh(`shield_forearm_strap_${idx + 1}`, strapGeo, matLeather));
        strapGeo.dispose();

        const bkl = makeMesh(`shield_strap_buckle_${idx + 1}`, buckleGeo, matTrim);
        bkl.position.set(padX, sy, -0.030 * S);
        animGroup.add(bkl);

        for (const sx of [-1, 1]) {
            const sRiv = makeMesh(`shield_strap_rivet_${idx + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matTrim);
            sRiv.position.set(padX + sx * 0.060 * S, sy, L.backZ - L.backDepth * 0.5 - 0.006 * S);
            sRiv.scale.set(0.75, 0.75, 0.6);
            animGroup.add(sRiv);
        }
    }
    buckleGeo.dispose();
    rivetGeo.dispose();

    // 10. Optional Skinned Volcanic Charm Tassel on Lower-Left Rim (Structure Knob 2)
    if (hasCharmTassel) {
        const tAng = -2.26;
        const anchorX = Math.cos(tAng) * (L.rimOuterR - 0.006 * S);
        const anchorY = Math.sin(tAng) * (L.rimOuterR - 0.006 * S);
        const anchorZ = L.discZ;

        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const charmRing = makeMesh('shield_charm_ring', ringGeo, matTrim);
        charmRing.position.set(anchorX, anchorY, anchorZ);
        charmRing.rotation.y = Math.PI * 0.5;
        animGroup.add(charmRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [anchorX, anchorY - 0.012 * S, anchorZ], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-40, 40], z: [-40, 40] }
        }));
        const tassel = makeSkinnedTube('shield_charm_tassel', [
            [0, 0, 0],
            [-0.008 * S, -0.062 * S, -0.008 * S],
            [-0.014 * S, -0.132 * S, -0.012 * S]
        ], [0.014 * S, 0.022 * S, 0.007 * S], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, 0, L.bossFrontZ + L.rCore + 0.025 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_shield_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}