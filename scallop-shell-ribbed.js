// Asset: scallop_shell_ribbed | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | rigClass: handheld_showcase | pivot: bottom-center

export const meta = {
    id: 'scallop_shell_ribbed',
    name: 'Scallop Shell Ribbed',
    pack: 'underwater',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.18, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'crafting_resource'],
    sceneTags: ['shell', 'ocean', 'marine', 'scallop', 'underwater', 'beach', 'loot'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'common', options: ['common', 'uncommon', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shellSpread: { type: 'number', group: 'proportion', default: 0.78, min: 0.55, max: 0.95, step: 0.05 },
        ribCount: { type: 'number', group: 'structure', default: 11, min: 7, max: 15, step: 2 },
        pearlSize: { type: 'number', group: 'proportion', default: 0.32, min: 0.0, max: 0.48, step: 0.08 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Banded Scallop', values: { rarity: 'common', accentColor: '', shellSpread: 0.78, ribCount: 11, pearlSize: 0.32, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Shore Shell', values: { rarity: 'common', accentColor: '', shellSpread: 0.65, ribCount: 7, pearlSize: 0.0, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Emperor Scallop', values: { rarity: 'legendary', accentColor: '', shellSpread: 0.92, ribCount: 15, pearlSize: 0.45, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Bioluminescent Abyssal Shell', values: { rarity: 'epic', accentColor: '#00E5FF', shellSpread: 0.80, ribCount: 11, pearlSize: 0.38, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sunken Gilded Shell', values: { rarity: 'rare', accentColor: '#D4A24C', shellSpread: 0.85, ribCount: 9, pearlSize: 0.24, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_conch_shell', 'undersea_pearl_chest', 'golden_vinyl_diver', 'abyssal_coral_reef'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'uncommon', 'rare', 'epic', 'legendary'], 'common');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shellSpread = clamp(options.shellSpread, 0.55, 0.95, 0.78);
    const ribCount = Math.floor(clamp(options.ribCount, 7, 15, 11));
    const pearlSize = clamp(options.pearlSize, 0.0, 0.48, 0.32);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.3, 1.0);

    setAppliedOptions({ rarity, accentColor, shellSpread, ribCount, pearlSize, nightMode, scale: S });

    const PALETTES = {
        common: { base: '#FFF2E0', pattern: '#D97A53', pearl: '#FFF8F0', hinge: '#A39281' },
        uncommon: { base: '#E2F0D9', pattern: '#3B8C5A', pearl: '#DFF9EB', hinge: '#5B7C63' },
        rare: { base: '#D9E1F2', pattern: '#2F6FD6', pearl: '#E1EFFF', hinge: '#5A6E8D' },
        epic: { base: '#F2DDF2', pattern: '#A371F7', pearl: '#F3E5FF', hinge: '#7E6B8D' },
        legendary: { base: '#FFF2CC', pattern: '#D4A24C', pearl: '#FFFDF0', hinge: '#8D7B5A' }
    };
    const pal = PALETTES[rarity] || PALETTES.common;
    const patHex = resolveHex(accentColor, pal.pattern);

    const L = strictLayout({
        S,
        shellW: 0.16 * S,
        shellH: 0.14 * S,
        shellD: 0.045 * S,
        hingeW: 0.055 * S,
        hingeH: 0.016 * S,
        rPearl: 0.018 * S * (pearlSize / 0.32)
    });

    // PBR Roughness Ladder (matte exterior, smooth polished interior, shiny/glossy pearl)
    const matOuter = makeMat('mat_shell_outer', 'organic_skin', { color: pal.base, roughness: 0.88, metalness: 0.0, aoAxis: 'radial_y' });
    const matInner = makeMat('mat_shell_inner', 'primary_surface', { color: '#FFFBF5', roughness: 0.28, metalness: 0.06 });
    const matHinge = makeMat('mat_shell_hinge', 'secondary_trim', { color: pal.hinge, roughness: 0.65, metalness: 0.15 });
    const matPearl = makeMat('mat_shell_pearl', 'emissive_core', {
        color: pal.pearl, roughness: 0.06, metalness: 0.25,
        emissive: nightMode ? patHex : '#000000',
        emissiveIntensity: nightMode ? 1.50 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: patHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.common;
        const patColor = rHex(applied.accentColor, p.pattern);
        if (matByName.mat_shell_outer) matByName.mat_shell_outer.color.set(p.base);
        if (matByName.mat_shell_hinge) matByName.mat_shell_hinge.color.set(p.hinge);
        if (matByName.mat_shell_pearl) {
            matByName.mat_shell_pearl.color.set(p.pearl);
            setNightEmissive(matByName.mat_shell_pearl, patColor, 1.50);
        }
    });

    const shellBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.shellW * 0.45, 0.005 * S], [L.shellW * 0.78, 0.024 * S],
        [L.shellW, L.shellH * 0.42], [L.shellW * 0.68, L.shellH * 0.88],
        [L.hingeW * 0.85, L.shellH * 0.98], [0, L.shellH]
    ], 16));

    const shellOuter = makeMesh('shell_outer_base', shellBaseGeo, matOuter);
    shellOuter.rotation.x = -Math.PI * 0.5;
    shellOuter.position.y = 0.004 * S;
    animGroup.add(markNamedPart(shellOuter));

    const shellInnerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.003 * S], [L.shellW * 0.42, 0.008 * S], [L.shellW * 0.74, 0.026 * S],
        [L.shellW * 0.96, L.shellH * 0.42], [L.shellW * 0.64, L.shellH * 0.86],
        [L.hingeW * 0.82, L.shellH * 0.95], [0, L.shellH - 0.003 * S]
    ], 16));

    const shellInner = makeMesh('shell_inner_liner', shellInnerGeo, matInner);
    shellInner.rotation.x = -Math.PI * 0.5;
    shellInner.position.y = 0.0055 * S;
    shellInner.scale.set(0.98, 0.98, 0.96);
    animGroup.add(shellInner);

    // Sculpted fan-out ribs matching true anatomical scallop shapes
    const halfRibs = Math.floor(ribCount / 2);
    for (let i = -halfRibs; i <= halfRibs; i++) {
        const normAngle = i / halfRibs;
        const angleRad = normAngle * (Math.PI * 0.32 * shellSpread);
        const cosA = Math.cos(angleRad), sinA = Math.sin(angleRad);
        
        const ribPts = [];
        const steps = 6;
        for (let k = 0; k <= steps; k++) {
            const frac = k / steps;
            const h = L.shellH * (0.05 + 0.92 * frac);
            const r = L.shellW * Math.sin(frac * Math.PI * 0.68) * (1.0 - Math.pow(Math.abs(normAngle), 2.4) * 0.18);
            const curveOffset = Math.sin(frac * Math.PI) * L.shellD * 0.85;
            
            ribPts.push([
                sinA * r,
                0.008 * S + curveOffset,
                -h * cosA
            ]);
        }

        const ribGeo = makeTaperedTube(ribPts, 0.004 * S + 0.004 * S * (1.0 - Math.abs(normAngle) * 0.45), 10, 4, { profile: 'round' });
        animGroup.add(makeMesh(`shell_fan_rib_${i + halfRibs}`, ribGeo, matOuter));
        ribGeo.dispose();
    }

    const earLGeo = makeRoundedBox(L.hingeW, L.hingeH, 0.006 * S, 0.002 * S, 1, 2.0);
    const earL = makeMesh('shell_hinge_ear_l', earLGeo, matHinge);
    earL.position.set(-L.hingeW * 0.58, 0.006 * S, -L.shellH * 0.96);
    earL.rotation.y = Math.PI * 0.06;
    animGroup.add(earL);

    const earR = makeMesh('shell_hinge_ear_r', earLGeo, matHinge);
    earR.position.set(L.hingeW * 0.58, 0.006 * S, -L.shellH * 0.96);
    earR.rotation.y = -Math.PI * 0.06;
    animGroup.add(earR);
    earLGeo.dispose();

    // Polished high-contrast pearl nestled inside the crown hinge
    if (pearlSize > 0.05) {
        const pearlGeo = new THREE.SphereGeometry(L.rPearl, 12, 10);
        const pearl = makeMesh('shell_pearl_focal', pearlGeo, matPearl);
        pearl.position.set(0, L.rPearl * 0.72 + 0.005 * S, -L.shellH * 0.68);
        animGroup.add(pearl);
        pearlGeo.dispose();

        // Little dynamic floaty water bubbles around the pearl
        const waterBubbleGeo = new THREE.SphereGeometry(0.004 * S, 6, 4);
        for (const [bi, bx, bz, bs] of [
            [1, 0.015, -0.62, 1.0],
            [2, -0.018, -0.58, 0.72],
            [3, 0.006, -0.72, 0.85]
        ]) {
            const bub = makeMesh(`shell_bubble_accent_${bi}`, waterBubbleGeo, matPearl, false);
            bub.position.set(bx * S, L.rPearl * 1.5 + 0.008 * S, bz * S);
            bub.scale.setScalar(bs);
            animGroup.add(bub);
        }
        waterBubbleGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.shellD, -L.shellH * 0.5], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_shell_main', type: 'box', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}