// Asset: brazier_coal_iron | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Blueprint: A medieval forged-iron brazier filled with coal, glowing embers, and dynamic heat signifiers.

export const meta = {
    id: 'brazier_coal_iron',
    name: 'Coal Filled Iron Brazier',
    pack: 'lighting_lamps',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['lighting_source', 'heat_source', 'surface_placement'],
    sceneTags: ['brazier', 'fire', 'coal', 'iron', 'lighting', 'dungeon', 'medieval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'dark_iron', options: ['dark_iron', 'rusted_bronze', 'gilded_paladin'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        brazierHeight: { type: 'number', group: 'proportion', default: 0.95, min: 0.75, max: 1.15, step: 0.05 },
        hasSideChains: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: true },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Dark Iron Dungeon Brazier', values: { colorway: 'dark_iron', accentColor: '', brazierHeight: 0.95, hasSideChains: true, nightMode: true, scale: 1.0 } },
        compact_min: { label: 'Compact Hearth Brazier', values: { colorway: 'rusted_bronze', accentColor: '', brazierHeight: 0.75, hasSideChains: false, nightMode: true, scale: 0.85 } },
        grand_max: { label: 'Grand Temple Brazier', values: { colorway: 'gilded_paladin', accentColor: '', brazierHeight: 1.15, hasSideChains: true, nightMode: true, scale: 1.15 } },
        night_or_state: { label: 'Blazing Infernal Beacon', values: { colorway: 'dark_iron', accentColor: '#FF3B6B', brazierHeight: 1.00, hasSideChains: true, nightMode: true, scale: 1.00 } },
        alt_silhouette: { label: 'Clean Sanctuary Flame', values: { colorway: 'gilded_paladin', accentColor: '#00E5FF', brazierHeight: 0.90, hasSideChains: false, nightMode: false, scale: 1.00 } }
    },
    relatedAssets: ['golden_artisan_desk', 'stylized_treasure_chest', 'golden_ui_trophy', 'golden_medieval_tavern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    // Parse options
    const colorway = pick(options.colorway, ['dark_iron', 'rusted_bronze', 'gilded_paladin'], 'dark_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const brazierHeight = clamp(options.brazierHeight, 0.75, 1.15, 0.95);
    const hasSideChains = options.hasSideChains !== undefined ? Boolean(options.hasSideChains) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, brazierHeight, hasSideChains, nightMode, scale: S });

    // Palette Configurations
    const PALETTES = {
        dark_iron: { metal: '#2A2E33', trim: '#4D535B', accent: '#D4A24C', glow: '#FF5E00', coal: '#1A1C1E' },
        rusted_bronze: { metal: '#5A3D28', trim: '#8B5A2B', accent: '#C87D55', glow: '#FF8A00', coal: '#1A1C1E' },
        gilded_paladin: { metal: '#363D45', trim: '#D4A24C', accent: '#EEF5FB', glow: '#00E5FF', coal: '#1A1C1E' }
    };
    const pal = PALETTES[colorway] || PALETTES.dark_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    // Layout configuration
    const L = strictLayout({
        S,
        totalH: brazierHeight * S,
        bowlRadius: 0.34 * S,
        bowlDepth: 0.20 * S,
        baseW: 0.38 * S,
        legThickness: 0.038 * S,
        rimThickness: 0.024 * S
    });

    // Material initializations
    const matMetal = makeMat('mat_brazier_metal', 'metal_hardware', { color: pal.metal, roughness: 0.34, metalness: 0.58, hdrMetalness: 0.92 });
    const matTrim = makeMat('mat_brazier_trim', 'metal_hardware', { color: pal.trim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90 });
    const matAccent = makeMat('mat_brazier_accent', 'secondary_trim', { color: pal.accent, roughness: 0.45, metalness: 0.12 });
    const matCoal = makeMat('mat_brazier_coal', 'stone_mineral', { color: pal.coal, roughness: 0.92, metalness: 0.02, microKind: 'cork' });
    const matGlow = makeMat('mat_brazier_glow', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 2.2 : 0.4,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.4, nightEmissive: glowHex, nightEmissiveIntensity: 2.2, nightUseAccent: true
    });

    // Style updater
    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.dark_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_brazier_metal) matByName.mat_brazier_metal.color.set(p.metal);
        if (matByName.mat_brazier_trim) matByName.mat_brazier_trim.color.set(p.trim);
        if (matByName.mat_brazier_accent) matByName.mat_brazier_accent.color.set(p.accent);
        if (matByName.mat_brazier_glow) {
            matByName.mat_brazier_glow.color.set(g);
            setDayEmissive(matByName.mat_brazier_glow, g, 0.40);
            setNightEmissive(matByName.mat_brazier_glow, g, 2.20);
        }
    });

    // 1. Pedestal Base & Pillar Assembly
    const baseLathePoints = [
        [0.08 * S, 0],
        [L.baseW * 0.5, 0.04 * S],
        [L.baseW * 0.4, 0.08 * S],
        [0.09 * S, 0.14 * S],
        [0.07 * S, L.totalH - L.bowlDepth - 0.08 * S],
        [0.15 * S, L.totalH - L.bowlDepth],
        [0, L.totalH - L.bowlDepth]
    ];
    const baseGeo = makeLatheProfile(baseLathePoints, 12);
    const pedestal = markNamedPart(makeMesh('brazier_pedestal', baseGeo, matMetal));
    pedestal.position.set(0, 0, 0);
    animGroup.add(pedestal);

    // Ornamented trim ring on pedestal center
    const trimRingGeo = makeLatheProfile([[0.091 * S, 0], [0.115 * S, 0.02 * S], [0.091 * S, 0.04 * S]], 12);
    const trimRing = makeMesh('brazier_pedestal_ring', trimRingGeo, matTrim);
    trimRing.position.set(0, L.totalH * 0.38, 0);
    animGroup.add(trimRing);

    // 2. Sculpted Bowl Structure (Hollow Basin)
    const bowlY = L.totalH - L.bowlDepth;
    const bowlOuterPoints = [
        [0.12 * S, 0],
        [L.bowlRadius, L.bowlDepth * 0.6],
        [L.bowlRadius + L.rimThickness, L.bowlDepth],
        [L.bowlRadius - 0.01 * S, L.bowlDepth],
        [0.08 * S, 0.02 * S],
        [0, 0.02 * S]
    ];
    const bowlGeo = makeLatheProfile(bowlOuterPoints, 16);
    const bowl = markNamedPart(makeMesh('brazier_bowl', bowlGeo, matMetal));
    bowl.position.set(0, bowlY, 0);
    animGroup.add(bowl);

    // Corner L-brackets / decorative straps wrapped around bowl
    for (let i = 0; i < 4; i++) {
        const angle = (i * Math.PI) / 2;
        const strapOffset = makeOffsetGroup(animGroup, `brazier_strap_parent_${i}`, { rot: [0, angle, 0], pos: [0, bowlY, 0] });
        
        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.bowlDepth * 1.08, 0.02 * S, 0.008 * S, 1, 2.5));
        const strap = makeMesh(`brazier_strap_${i}`, strapGeo, matTrim);
        strap.position.set(0, L.bowlDepth * 0.46, L.bowlRadius * 0.94);
        strap.rotation.x = -0.15; // wrap slightly to follow bowl curve
        strapOffset.add(strap);

        // Domed rivets on the straps
        const rivetGeo = new THREE.SphereGeometry(0.012 * S, 6, 6);
        const rivetTop = makeMesh(`brazier_rivet_t_${i}`, rivetGeo, matAccent);
        rivetTop.position.set(0, L.bowlDepth * 0.82, L.bowlRadius * 0.92);
        const rivetBot = makeMesh(`brazier_rivet_b_${i}`, rivetGeo, matAccent);
        rivetBot.position.set(0, L.bowlDepth * 0.18, L.bowlRadius * 0.95);
        strapOffset.add(rivetTop, rivetBot);
    }

    // 3. Forged Bracket Legs
    for (let i = 0; i < 3; i++) {
        const angle = (i * Math.PI * 2) / 3;
        const legOffset = makeOffsetGroup(animGroup, `brazier_leg_parent_${i}`, { rot: [0, angle, 0] });

        // Heavy curving leg strut bracing bowl base to pedestal rim
        makeStrutBetween(
            `brazier_leg_strut_${i}`,
            [0.10 * S, 0.06 * S, 0],
            [L.bowlRadius * 0.85, bowlY + L.bowlDepth * 0.15, 0],
            L.legThickness,
            matTrim,
            { parent: legOffset, embed: 0.015 * S }
        );

        // Stylized lower bracket hook footing
        const clawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.05 * S, 0.09 * S, 0.010 * S, 2, 2.5));
        const claw = makeMesh(`brazier_claw_${i}`, clawGeo, matAccent);
        claw.position.set(0, 0.02 * S, L.baseW * 0.52);
        legOffset.add(claw);
    }

    // 4. Coal Clump Packing (Inside Hollow Bowl Bowl)
    const coalCenterY = bowlY + L.bowlDepth * 0.45;
    const coalBedGeo = makeLatheProfile([[0, 0], [L.bowlRadius * 0.94, 0.04 * S], [0, L.bowlDepth * 0.65]], 12);
    const coalBed = makeMesh('brazier_coal_bed', coalBedGeo, matCoal);
    coalBed.position.set(0, coalCenterY, 0);
    animGroup.add(coalBed);

    // Individual procedurally offset jagged coal rocks
    const rockCount = 14;
    const coalRadius = 0.055 * S;
    for (let j = 0; j < rockCount; j++) {
        const ratio = j / rockCount;
        const dist = L.bowlRadius * (0.35 + 0.55 * Math.sin(ratio * Math.PI));
        const ang = ratio * Math.PI * 2 + (j % 3) * 0.4;
        const rx = dist * Math.cos(ang);
        const rz = dist * Math.sin(ang);
        const ry = coalCenterY + 0.03 * S + 0.04 * S * Math.cos(ratio * 4.0);

        const rockGeo = new THREE.DodecahedronGeometry(coalRadius * (0.8 + 0.4 * (j % 2)), 0);
        const rock = makeMesh(`brazier_coal_rock_${j}`, rockGeo, matCoal);
        rock.position.set(rx, ry, rz);
        rock.rotation.set(j * 0.25, j * 0.45, j * 0.15);
        animGroup.add(rock);
    }

    // 5. Fire & Smoldering Embers (Central Core Emissive Glow)
    const coreGlowGeo = new THREE.SphereGeometry(L.bowlRadius * 0.62, 8, 8);
    // Flat-scaled glow core peaking out of central coals
    const coreGlow = makeMesh('brazier_glow_core', coreGlowGeo, matGlow, false);
    coreGlow.scale.set(1.0, 0.42, 1.0);
    coreGlow.position.set(0, coalCenterY + 0.04 * S, 0);
    animGroup.add(coreGlow);

    // Heat distortion / Flame particle cards (VFX Signifier representation)
    const vfxWingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.04 * S, 0.26 * S, 0.016 * S, 0.008 * S, 1, 2.5));
    for (let k = 0; k < 4; k++) {
        const angle = (k * Math.PI) / 2 + 0.35;
        const vfxOff = makeOffsetGroup(animGroup, `brazier_vfx_off_${k}`, { rot: [0, angle, 0] });
        const flameVfx = makeMesh(`brazier_vfx_flame_${k}`, vfxWingGeo, matGlow);
        flameVfx.position.set(0.06 * S, coalCenterY + 0.16 * S, 0.06 * S);
        flameVfx.rotation.set(0.35, 0, -0.22);
        flameVfx.userData.allowFloat = true;
        vfxOff.add(flameVfx);
    }

    // 6. Suspended Side Hanging Chains (Autonomous Structural Extension)
    if (hasSideChains) {
        for (let s = 0; s < 2; s++) {
            const sideSgn = s === 0 ? -1 : 1;
            const chainAngle = s === 0 ? Math.PI : 0;
            const chainOffset = makeOffsetGroup(animGroup, `brazier_chain_parent_${s}`, { rot: [0, chainAngle, 0], pos: [0, bowlY + L.bowlDepth * 0.78, 0] });

            // Bracket holding loop ring
            const loopGeo = new THREE.RingGeometry(0.024 * S, 0.038 * S, 8);
            const loop = makeMesh(`brazier_loop_${s}`, loopGeo, matAccent);
            loop.position.set(0, 0, L.bowlRadius + 0.015 * S);
            loop.rotation.y = Math.PI / 2;
            chainOffset.add(loop);

            // Hanging multi-chain rings
            for (let c = 0; c < 3; c++) {
                const ringThick = 0.008 * S;
                const ringRad = 0.028 * S;
                const ringGeo = new THREE.RingGeometry(ringRad - ringThick, ringRad, 8);
                const ring = makeMesh(`brazier_chain_ring_${s}_${c}`, ringGeo, matTrim);
                
                const ringY = -0.04 * S - c * 0.046 * S;
                const ringZ = L.bowlRadius + 0.025 * S + (c % 2 === 0 ? 0.005 * S : 0);
                ring.position.set(0, ringY, ringZ);
                ring.rotation.y = c % 2 === 0 ? Math.PI / 2 : 0;
                chainOffset.add(ring);
            }
        }
    }

    // Standard blind-plug gameplay sockets
    addSocket('top_stack', animGroup, [0, coalCenterY + 0.15 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_breath'] });
    addSocket('slot_1', animGroup, [0, L.totalH, 0], [0, 0, 0], { accepts: ['prop_small', 'tool'] });

    // Colliders (Analytical Physics Envelopes)
    addAutoCollider(animGroup, { name: 'col_brazier_base', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}