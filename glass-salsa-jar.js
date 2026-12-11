// Asset: glass_salsa_jar | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Description: A stylized, plump glass salsa jar filled with rich chunky salsa, featuring a metallic screw cap and a paper label decal.

export const meta = {
    id: 'glass_salsa_jar',
    name: 'Glass Salsa Jar',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.16, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['salsa', 'jar', 'glass', 'sauce', 'condiment', 'mexican', 'food', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        spiciness: { type: 'select', group: 'style', default: 'medium', options: ['mild', 'medium', 'hot'] },
        labelColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.75, min: 0.40, max: 0.90, step: 0.05 },
        hasRibbedDetail: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Zesty Medium Salsa', values: { spiciness: 'medium', labelColor: '', fillRatio: 0.75, hasRibbedDetail: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Hot Shot', values: { spiciness: 'hot', labelColor: '', fillRatio: 0.50, hasRibbedDetail: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Fiesta Party Size', values: { spiciness: 'mild', labelColor: '', fillRatio: 0.90, hasRibbedDetail: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Ghost Pepper Glow', values: { spiciness: 'hot', labelColor: '#FF9E2C', fillRatio: 0.80, hasRibbedDetail: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Smooth Mild Jar', values: { spiciness: 'mild', labelColor: '#56A846', fillRatio: 0.70, hasRibbedDetail: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tortilla_chips_bowl', 'guacamole_dip_bowl', 'sour_cream_tub', 'fiesta_picado_banner'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset,
        makeCanvasDecal, mountSurfaceDecal
    } = K;

    const spiciness = pick(options.spiciness, ['mild', 'medium', 'hot'], 'medium');
    const labelColor = typeof options.labelColor === 'string' ? options.labelColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.40, 0.90, 0.75);
    const hasRibbedDetail = options.hasRibbedDetail !== undefined ? Boolean(options.hasRibbedDetail) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ spiciness, labelColor, fillRatio, hasRibbedDetail, nightMode, scale: S });

    // 60-30-10 Color Scheme
    const PALETTES = {
        mild: { salsa: '#2E6F40', cap: '#D4A24C', labelBg: '#FFF6E5', text: '#2E6F40', chili: '#56A846' }, // Green Verde Salsa
        medium: { salsa: '#C93B4B', cap: '#D4A24C', labelBg: '#FFF6E5', text: '#C93B4B', chili: '#FF9E2C' }, // Regular red salsa
        hot: { salsa: '#9E1B26', cap: '#3A414A', labelBg: '#FFF6E5', text: '#9E1B26', chili: '#FF3B6B' } // Fiery dark red
    };

    const pal = PALETTES[spiciness] || PALETTES.medium;
    const resolvedLabelBg = resolveHex(labelColor, pal.labelBg);

    // Dimension Layout variables scaled by S
    const L = strictLayout({
        S,
        rBase: 0.085 * S,
        rBelly: 0.11 * S,
        bodyH: 0.17 * S,
        neckH: 0.035 * S,
        rNeck: 0.075 * S,
        rCap: 0.082 * S,
        capH: 0.02 * S
    });

    // PBR Materials
    const matGlass = makeMat('mat_salsa_glass', 'glass_clear', {
        color: '#E0F7FA',
        roughness: 0.08,
        metalness: 0.15,
        transparent: true,
        opacity: 0.38,
        side: THREE.FrontSide,
        depthWrite: false
    });

    const matSalsa = makeMat('mat_salsa_contents', 'organic_skin', {
        color: pal.salsa,
        roughness: 0.65,
        metalness: 0.05,
        emissive: pal.salsa,
        emissiveIntensity: nightMode ? 0.95 : 0.0,
        dayEmissive: pal.salsa,
        dayEmissiveIntensity: 0.0,
        nightEmissive: pal.salsa,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    const matSeeds = makeMat('mat_salsa_seeds', 'organic_skin', {
        color: '#FFF9C4',
        roughness: 0.40,
        metalness: 0.05
    });

    const matCap = makeMat('mat_salsa_cap', 'metal_hardware', {
        color: pal.cap,
        roughness: 0.28,
        metalness: 0.58,
        hdrMetalness: 0.92
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.spiciness] || PALETTES.medium;
        if (matByName.mat_salsa_contents) {
            matByName.mat_salsa_contents.color.set(p.salsa);
            setDayEmissive(matByName.mat_salsa_contents, p.salsa, 0.0);
            setNightEmissive(matByName.mat_salsa_contents, p.salsa, 0.95);
        }
        if (matByName.mat_salsa_cap) {
            matByName.mat_salsa_cap.color.set(p.cap);
        }
    });

    // --- 1. GLASS OUTER JAR (Primary Silhouette) ---
    // Smooth, plump glass body profile with G2 curvature (Vinyl pop aesthetic)
    const glassGeo = makeLatheProfile([
        [0, 0],
        [L.rBase * 0.80, 0],
        [L.rBase, 0.015 * S],
        [L.rBelly, L.bodyH * 0.45],
        [L.rBelly * 0.98, L.bodyH * 0.75],
        [L.rNeck, L.bodyH],
        [L.rNeck, L.bodyH + L.neckH],
        [L.rNeck * 1.05, L.bodyH + L.neckH],
        [L.rNeck * 0.90, L.bodyH + L.neckH],
        [L.rNeck * 0.90, L.bodyH]
    ], 20);
    const jarOuterMesh = markNamedPart(makeMesh('salsa_jar_glass', glassGeo, matGlass, false));
    animGroup.add(jarOuterMesh);
    glassGeo.dispose();

    // --- 2. SALSA CONTENTS (Secondary Volume) ---
    // Clamped height derived from fillRatio, safely offset inward to prevent Z-fight with glass walls
    const salsaTopY = 0.012 * S + (L.bodyH - 0.024 * S) * fillRatio;
    const evalOuterR = (y) => {
        const u = Math.max(0, Math.min(1, y / L.bodyH));
        return L.rBase + (L.rBelly - L.rBase) * Math.sin(u * Math.PI);
    };

    const contentsGeo = makeLatheProfile([
        [0, 0.008 * S],
        [L.rBase * 0.72, 0.008 * S],
        [L.rBase * 0.92, 0.015 * S],
        [evalOuterR(salsaTopY * 0.5) * 0.94, salsaTopY * 0.5],
        [evalOuterR(salsaTopY) * 0.93, salsaTopY],
        [0, salsaTopY]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('salsa_contents', contentsGeo, matSalsa, false)));
    contentsGeo.dispose();

    // --- 3. METALLIC SCREW CAP ---
    // Chunky lid seating over the jar neck rim
    const capTopY = L.bodyH + L.neckH;
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, capTopY],
        [L.rCap * 0.96, capTopY],
        [L.rCap, capTopY + 0.004 * S],
        [L.rCap, capTopY + L.capH],
        [L.rNeck * 0.92, capTopY + L.capH]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('salsa_lid_cap', capGeo, matCap)));
    capGeo.dispose();

    // --- 4. ASYMMETRIC / CHUNKY DETAILS (Chili Pepper & Ribbed Detail) ---
    if (hasRibbedDetail) {
        // Vertical stylized glass panel moldings around bottom edge of the jar (Chibi feature)
        for (let i = 0; i < 6; i++) {
            const angle = (i / 6) * Math.PI * 2;
            const x = Math.cos(angle) * L.rBase * 0.98;
            const z = Math.sin(angle) * L.rBase * 0.98;
            const ribPts = [
                [x, 0.015 * S, z],
                [x * 1.08, L.bodyH * 0.25, z * 1.08],
                [x, L.bodyH * 0.40, z]
            ];
            const ribGeo = makeTaperedTube(ribPts, 0.006 * S, 6, 6, { profile: 'round' });
            animGroup.add(makeMesh(`glass_structural_rib_${i + 1}`, ribGeo, matGlass, false));
            ribGeo.dispose();
        }
    }

    // --- 5. CHUNKY INGREDIENT CHUNKS (Salsa seeds & Pepper inclusions visible inside) ---
    const seedGeo = new THREE.SphereGeometry(0.008 * S, 6, 5);
    const seedOffsets = [
        [0.038, 0.06, 0.045, 1.1],
        [-0.042, 0.11, -0.032, 0.9],
        [0.025, 0.08, -0.055, 1.0],
        [-0.035, 0.04, 0.042, 0.8],
        [0.052, 0.12, -0.015, 1.2],
        [-0.058, 0.07, 0.018, 0.95]
    ];
    for (const [idx, bx, by, bz, bs] of seedOffsets.entries()) {
        const seed = makeMesh(`salsa_seed_chunk_${idx + 1}`, seedGeo, matSeeds, false);
        const insideY = Math.min(salsaTopY - 0.012 * S, by * S);
        seed.position.set(bx * S, insideY, bz * S);
        seed.scale.set(bs * 1.5, bs * 0.8, bs); // Flat oval seed look
        seed.rotation.set(Math.random() * 0.5, Math.random() * 3.14, Math.random() * 0.5);
        animGroup.add(seed);
    }
    seedGeo.dispose();

    // --- 6. WRAPAROUND PAPER LABEL DECAL ---
    const labelW = L.rBelly * 1.85;
    const labelH = L.bodyH * 0.48;

    const decalMat = makeCanvasDecal('mat_salsa_label_art', (ctx, w, h) => {
        // Base label color background (warm cream)
        ctx.fillStyle = resolvedLabelBg;
        ctx.fillRect(0, 0, w, h);

        // Top and bottom accent border banners
        ctx.fillStyle = pal.text;
        ctx.fillRect(0, 0, w, h * 0.12);
        ctx.fillRect(0, h * 0.88, w, h * 0.12);

        // Draw central motif (A stylized chili pepper vector graphic)
        const cx = w * 0.5;
        const cy = h * 0.52;

        ctx.strokeStyle = pal.chili;
        ctx.fillStyle = pal.chili;
        ctx.lineWidth = 4;
        ctx.beginPath();
        // Symmetrical chibi pepper layout
        ctx.arc(cx, cy, 14, 0, Math.PI, false);
        ctx.quadraticCurveTo(cx - 12, cy + 24, cx - 2, cy + 32);
        ctx.quadraticCurveTo(cx + 12, cy + 24, cx + 14, cy);
        ctx.closePath();
        ctx.fill();

        // Stem
        ctx.fillStyle = '#56A846';
        ctx.beginPath();
        ctx.moveTo(cx - 4, cy - 2);
        ctx.quadraticCurveTo(cx, cy - 10, cx + 8, cy - 14);
        ctx.quadraticCurveTo(cx + 4, cy - 4, cx + 4, cy - 2);
        ctx.closePath();
        ctx.fill();

        // High contrast stylized text lettering
        ctx.fillStyle = pal.text;
        ctx.font = 'bold 22px Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('SALSA', w * 0.5, h * 0.32, w * 0.85);

        ctx.font = '12px Courier, monospace';
        ctx.fillStyle = '#3A414A';
        ctx.fillText('• CHIBI STYLE •', w * 0.5, h * 0.82, w * 0.75);
    }, {
        width: 256,
        height: 128,
        roughness: 0.82,
        metalness: 0.05
    });

    // Mount on front (+Z) face of glass jar body
    mountSurfaceDecal('salsa_front_label', jarOuterMesh, decalMat, [labelW, labelH], {
        face: '+z',
        shape: 'rect',
        surfaceOffset: 0.003 * S,
        conformToSurface: 'auto'
    });

    // --- 7. REGISTRY, SOCKETS, COLLIDERS & FINALIZATION ---
    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_salsa_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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